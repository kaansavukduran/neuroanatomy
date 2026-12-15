package io.github.kaansavukduran.neuroanatomy;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.Voice;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.URLConnection;
import java.util.Collections;

public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView web;

    private TextToSpeech speech;
    private volatile boolean voiceReady;
    private volatile Voice turkishVoice;
    private volatile Voice englishVoice;

    public final class NeuroVoice {
        @JavascriptInterface
        public boolean speak(String text) {
            return read(text, turkishVoice);
        }

        @JavascriptInterface
        public boolean speakEnglish(String text) {
            return read(text, englishVoice);
        }

        private boolean read(String text, Voice voice) {
            if (!voiceReady || voice == null || text == null || text.trim().isEmpty()
                    || text.length() > TextToSpeech.getMaxSpeechInputLength()) return false;
            if (speech.setVoice(voice) != TextToSpeech.SUCCESS) return false;
            return speech.speak(text, TextToSpeech.QUEUE_FLUSH, null, "lesson") == TextToSpeech.SUCCESS;
        }

        @JavascriptInterface
        public void stop() {
            if (voiceReady) speech.stop();
        }
    }

    private void findVoice(int status) {
        if (status != TextToSpeech.SUCCESS || isDestroyed()) return;
        java.util.Set<Voice> voices = speech.getVoices();
        if (voices == null) return;
        for (Voice voice : voices) {
            if (voice.isNetworkConnectionRequired()
                    || voice.getFeatures().contains(TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED)) continue;
            String language = voice.getLocale().getLanguage();
            if (turkishVoice == null && "tr".equals(language)) turkishVoice = voice;
            if (englishVoice == null && "en".equals(language)) englishVoice = voice;
        }
        voiceReady = turkishVoice != null || englishVoice != null;
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout frame = new FrameLayout(this);
        frame.setBackgroundColor(Color.rgb(20, 21, 26));
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            frame.setOnApplyWindowInsetsListener((view, insets) -> {
                Insets area = insets.getInsets(WindowInsets.Type.systemBars()
                        | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                view.setPadding(area.left, area.top, area.right, area.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        web = new WebView(this);
        web.setBackgroundColor(Color.rgb(20, 21, 26));
        web.setHorizontalScrollBarEnabled(false);
        web.setVerticalScrollBarEnabled(false);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setUseWideViewPort(true);
        settings.setSupportZoom(true);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.setWebViewClient(new LocalClient());
        speech = new TextToSpeech(this, this::findVoice);
        // Only the packaged local origin is served. External references open in the browser.
        web.addJavascriptInterface(new NeuroVoice(), "NeuroVoice");
        frame.addView(web);
        setContentView(frame);
        if (state == null || web.restoreState(state) == null) {
            web.loadUrl("https://" + HOST + "/index.html");
        }
    }

    private boolean isLocal(Uri uri) {
        return "https".equals(uri.getScheme()) && HOST.equals(uri.getAuthority());
    }

    private static String mimeType(String name) {
        if (name.endsWith(".js") || name.endsWith(".mjs")) return "text/javascript";
        if (name.endsWith(".css")) return "text/css";
        if (name.endsWith(".html")) return "text/html";
        if (name.endsWith(".wasm")) return "application/wasm";
        if (name.endsWith(".webmanifest")) return "application/manifest+json";
        if (name.endsWith(".mp3")) return "audio/mpeg";
        if (name.endsWith(".txt") || name.endsWith(".md")) return "text/plain";
        if (name.endsWith(".glb")) return "model/gltf-binary";
        if (name.endsWith(".gltf")) return "model/gltf+json";
        if (name.endsWith(".json")) return "application/json";
        if (name.endsWith(".woff2")) return "font/woff2";
        if (name.endsWith(".svg")) return "image/svg+xml";
        String guess = URLConnection.guessContentTypeFromName(name);
        return guess == null ? "application/octet-stream" : guess;
    }

    private class LocalClient extends WebViewClient {
        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            if (isLocal(uri)) return false;
            if ("https".equals(uri.getScheme()) && request.isForMainFrame() && request.hasGesture()) {
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, uri).addCategory(Intent.CATEGORY_BROWSABLE));
                } catch (ActivityNotFoundException ex) {
                    Toast.makeText(MainActivity.this, "Bağlantıyı açmak için tarayıcı gerekiyor.", Toast.LENGTH_LONG).show();
                }
            }
            return true;
        }

        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
            Uri uri = request.getUrl();
            String path = uri.getPath();
            if (isLocal(uri) && path != null && path.startsWith("/") && !path.contains("..")
                    && !path.contains("\\") && !path.contains("//")) {
                String name = path.equals("/") ? "index.html" : path.substring(1);
                try {
                    InputStream data = getAssets().open(name);
                    String mime = mimeType(name);
                    String encoding = (mime.startsWith("text/") || mime.endsWith("json")) ? "UTF-8" : null;
                    return new WebResourceResponse(mime, encoding, 200, "OK",
                            Collections.singletonMap("Cache-Control", "no-store"), data);
                } catch (IOException ignored) {
                    // Offline requests never fall through to a network connection.
                }
            }
            return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found",
                    Collections.emptyMap(), new ByteArrayInputStream(new byte[0]));
        }
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        web.saveState(out);
        super.onSaveInstanceState(out);
    }

    @Override
    protected void onPause() {
        if (voiceReady) speech.stop();
        web.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
    }

    @Override
    protected void onDestroy() {
        voiceReady = false;
        speech.shutdown();
        ((FrameLayout)web.getParent()).removeView(web);
        web.destroy();
        super.onDestroy();
    }
}
