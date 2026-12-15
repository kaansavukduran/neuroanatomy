import { readFileSync, writeFileSync } from 'node:fs';
import { NtExecutable, NtExecutableResource, Data, Resource } from 'resedit';

const [exePath, iconPath, version] = process.argv.slice(2);
const exe = NtExecutable.from(readFileSync(exePath), { ignoreCert: true });
const resources = NtExecutableResource.from(exe);
const icons = Data.IconFile.from(readFileSync(iconPath)).icons.map(item => item.data);
const {id, lang} = Resource.IconGroupEntry.fromEntries(resources.entries)[0] || { id: 1, lang: 1033 };
Resource.IconGroupEntry.replaceIconsForResource(resources.entries, id, lang, icons);
const info = Resource.VersionInfo.fromEntries(resources.entries)[0] || Resource.VersionInfo.createEmpty();
const name = 'Neuroanatomy';
const numbers = version.split('.').map(Number);
info.setFileVersion(...numbers, 0, 1033);
info.setProductVersion(...numbers, 0, 1033);
info.setStringValues({lang: 1033, codepage: 1200}, {
  ProductName: 'Anatomy', FileDescription: 'Anatomy', InternalName: name, OriginalFilename: name + '.exe',
  CompanyName: name, LegalCopyright: 'Neuroanatomy'
});
info.outputToResourceEntries(resources.entries);
resources.outputResource(exe);
writeFileSync(exePath, Buffer.from(exe.generate()));
