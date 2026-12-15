"""Generate the original translucent teaching silhouette, in centimetres.

Run python3 skin.py with NumPy, SciPy, VTK installed. Copy body.bin to public/.
The outline is a smooth union of contours, not segmented patient anatomy.
"""
from pathlib import Path
import numpy as np
from scipy.interpolate import PchipInterpolator
import vtk
from vtk.util.numpy_support import numpy_to_vtk, vtk_to_numpy

spacing=.24
axes=[np.arange(lo,hi,spacing,dtype=np.float32) for lo,hi in [(-52,52),(-2,177),(-17,23)]]
field=np.full([len(a) for a in axes],20,np.float32)
def viewport(mins,maxs,margin):
    sl=tuple(slice(np.searchsorted(a,lo-margin),np.searchsorted(a,hi+margin)) for a,lo,hi in zip(axes,mins,maxs))
    return field[sl],np.ix_(*[a[s] for s,a in zip(sl,axes)])
def blend(dst,d,k,cavity=False):
    if cavity: dst*=-1
    d=np.minimum(dst,d)-np.maximum(k-np.abs(dst-d),0)**2/(4*k)
    dst[:]=-d if cavity else d
def contour(rows,k=1.5):
    # y, x centre, z centre, x radius, z radius
    table=np.array(rows[::-1],np.float32)
    y0,x0,z0,w0,h0=table.T
    dst,(x,y,z)=viewport([(x0-w0).min(),y0.min(),(z0-h0).min()],[(x0+w0).max(),y0.max(),(z0+h0).max()],k+1)
    xc,zc,w,h=np.moveaxis(PchipInterpolator(y0,table[:,1:])(y.clip(y0.min(),y0.max())).astype(np.float32),-1,0)
    d=(np.sqrt(((x-xc)/w)**2+((z-zc)/h)**2)-1)*np.minimum(w,h)
    blend(dst,np.maximum(d,np.maximum(y0.min()-y,y-y0.max())),k)
def oval(cx,cy,cz,w,h,t,k=.6,cavity=False):
    c=np.array([cx,cy,cz])
    r=np.array([w,h,t])
    dst,(x,y,z)=viewport(c-r,c+r,k+.7)
    d=(np.sqrt(((x-cx)/w)**2+((y-cy)/h)**2+((z-cz)/t)**2)-1)*min(r)
    blend(dst,d,k,cavity)
def digit(a,b,r):
    a,b=np.array(a),np.array(b)
    dst,grid=viewport(np.minimum(a,b),np.maximum(a,b),r+1)
    d=b-a
    u=np.clip(sum((x-i)*j for x,i,j in zip(grid,a,d))/np.dot(d,d),0,1)
    blend(dst,np.sqrt(sum((x-(i+u*j))**2 for x,i,j in zip(grid,a,d)))-r*(1.06-.14*u),.32)

# Skull, face, neck, shoulder girdle, rib cage, waist and pelvis.
contour([
 (175.2,0,-1.1,.25,.3),(174.7,0,-1,3.2,3.6),(173,0,-1,5.9,7.1),
 (170,0,-.85,7.5,9.1),(166.2,0,-.65,7.95,9.85),(163,0,-.8,7.55,9.6),
 (160,0,-.52,7.4,9.2),(157.4,0,-.25,6.65,8.9),(155.3,0,-.7,6.12,9.05),
 (153.5,0,-1,5.85,8.85),(152.2,0,-1.15,5.65,7.75),(151,0,-1.5,5.6,5.6),
 (149.5,0,-1.5,5.67,5.25),(147.8,0,-1.6,6.36,5.8),(146,0,-1.6,9.55,6.78),
 (143,0,-1.65,17.2,8.5),(141,0,-1.64,19.8,9.15),(136.5,0,-1.1,17.85,10.65),
 (132,0,-1,16.6,11.8),(128.5,0,-1,16.1,12.1),(122,0,-.9,14.65,10.8),
 (116.5,0,-.2,13.5,9.9),(111,0,.1,12.75,9.25),(105,0,.32,14.22,9.92),
 (99,0,0,16.16,10.4),(94,0,-1,16.62,10.82),(90,0,-1,15.34,9.65),
 (86,0,-.6,10.45,7.7),(82,0,0,1,1)],1.75)
oval(0,152.7,6.44,3.15,1.68,2.13,.85)
oval(0,160,8.98,1.12,2.65,1.17,.65)
oval(0,158.9,9.8,1.45,.91,1.26)
oval(0,155.8,8.56,2.42,.56,.44,.24)
oval(0,155.02,8.51,2.33,.47,.47,.25)
oval(0,155.4,8.95,2.45,.10,.33,.18,True)

for s in (-1,1):
    oval(3.15*s,162.3,9,2.28,1.44,1.9,.52,True)
    oval(3.2*s,164.2,8,2.46,.58,.85,.49)
    oval(4.22*s,160,6.45,1.92,1.36,1.28,.95)
    oval(s*1.18,158.62,9.18,.73,.63,.73,.26)
    oval(7.58*s,160.65,-.3,1.36,3,1.56,.45)
    oval(8.42*s,160.82,.51,.65,1.8,.92,.39,True)
    # Upper arm, forearm and palms facing forward, thumbs lateral.
    contour([
      (144.72,18*s,-.4,.34,.3),(144.1,18.4*s,-.2,3.1,2.6),
      (141,19.3*s,-.2,6.2,5.9),(137,20.8*s,-.24,6.75,6.79),
      (132,22.51*s,-.55,5.9,6.25),(128,24*s,-.77,5.25,6.23),
      (123,26*s,-.91,5.01,5.97),(118,27.92*s,-.97,4.38,4.84),
      (113,29.89*s,-1.34,4.15,4.36),(110,31.2*s,-.65,4.57,4.51),
      (106.5,32.8*s,-.05,4.83,4.47),(102,34.3*s,.5,4.32,3.91),
      (98,35.69*s,1.01,3.57,3.18),(91,38.4*s,1.83,2.83,2.24),
      (89.1,39.1*s,2.28,2.92,2.1),(86,40.1*s,2.45,3.94,2.09),
      (82,41.38*s,2.85,4.16,1.6),(80.45,41.7*s,2.95,3.92,1.27),
      (79.4,42.1*s,3.12,2.6,.71)],1.5)
    for a,b,c,d,r in [(42.42,86.5,48.28,81.36,.99),(44.48,81.5,47.58,74.83,.83),
      (42.51,81.3,44.21,72.89,.88),(40.37,81.35,40.55,73.89,.82),(38.33,81.9,37.6,76.38,.74)]:
        digit([s*a,b,2.87],[s*c,d,3.96],r)
    contour([
      (98,8*s,-1,4.15,5),(93,8.34*s,-.92,8.61,10.4),
      (88,8.61*s,-.51,9.18,10.82),(83,8.84*s,-.21,8.82,10.01),
      (78,9*s,.18,8.43,9.46),(72,9.22*s,.68,7.98,8.82),
      (65,9.49*s,1.01,6.96,7.82),(58,9.8*s,.74,5.91,6.17),
      (51,10*s,.17,5.32,5.84),(48.1,10*s,.35,5.19,5.63),
      (45,10.1*s,-.15,4.98,5.42),(38,10.36*s,-1.28,5.41,6.07),
      (34,10.63*s,-1.84,5.89,6.27),(30,10.81*s,-1.82,5.65,5.72),
      (24,11.25*s,-1.52,4.61,4.65),(17,11.62*s,-1.08,3.4,3.73),
      (11,11.86*s,-.91,2.9,3.59),(7.8,12*s,-.8,3.46,3.9),
      (4.1,12.4*s,-1.88,3.17,4.91),(.2,12.6*s,-2.75,1,.59)],1.36)
    oval(10*s,48.35,5.17,2.6,3.25,1.17,.87)
    oval(12*s,3.2,-2.4,3.57,3.36,5.94,1.2)
    oval(12.78*s,3.5,4.35,3.93,3.15,7.65,1.05)
    oval(13.3*s,2.17,11.42,5.02,2.29,5.76,.85)
    for n,(x,z,r) in enumerate([(10.6,17.7,1.34),(12.85,17.8,1.07),(14.78,17.14,.93),(16.5,16.35,.84),(18.01,15.47,.76)]):
        digit([s*(x-.6),1.66,13.3],[s*x,1.33,z],r)

volume=vtk.vtkImageData()
volume.SetDimensions(*field.shape)
volume.SetSpacing(*[spacing]*3)
volume.SetOrigin(*[float(a[0]) for a in axes])
voxelValues=numpy_to_vtk(np.ascontiguousarray(field.transpose(2,1,0)).ravel(),deep=True)
volume.GetPointData().SetScalars(voxelValues)
mc=vtk.vtkFlyingEdges3D()
mc.SetInputData(volume)
mc.ComputeNormalsOff()
mc.SetValue(0,0)
mc.Update()
poly=mc.GetOutput()
dec=vtk.vtkQuadricDecimation()
dec.SetInputData(poly)
dec.SetTargetReduction(1-58000/poly.GetNumberOfCells())
dec.VolumePreservationOn()
dec.Update()
mesh=dec.GetOutput()
p=vtk_to_numpy(mesh.GetPoints().GetData())
tri=vtk_to_numpy(mesh.GetPolys().GetConnectivityArray()).reshape((-1,3))
p[:,1]=np.maximum(0,p[:,1])
assert p.shape[0]<65535 and tri.max()<p.shape[0] and p.min()>-90 and p.max()<180
print(p.shape,tri.shape,p.min(axis=0),p.max(axis=0))
Path('body.bin').write_bytes(np.array([p.shape[0],tri.shape[0]],'<u4').tobytes()+np.rint(100*p).astype('<i2').tobytes()+tri[:,::-1].astype('<u2').tobytes())
