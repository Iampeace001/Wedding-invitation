import { invitation } from './invitation.js';

const { cloudName, uploadPreset, tag: liveTag, maxFileMB, maxPerGuest } = invitation.photos;
// Test uploads carry their own tag so they never appear on the live wall.
export const PHOTO_TAG = invitation.isProduction ? liveTag : `${liveTag}-test`;
export const MAX_FILE_BYTES = maxFileMB * 1024 * 1024;
export const MAX_PER_GUEST = maxPerGuest;
const COUNT_KEY = `photos-shared:${PHOTO_TAG}`;
const NAME_KEY = 'photos-guest-name';

export const sharedCount = () => Number(localStorage.getItem(COUNT_KEY)) || 0;
export const addShared = n => localStorage.setItem(COUNT_KEY, String(sharedCount() + n));
export const savedName = () => localStorage.getItem(NAME_KEY) || '';
export const saveName = name => localStorage.setItem(NAME_KEY, name);

// Cloudinary resizes and picks WebP/AVIF per device, so slow phones get small files.
export const photoUrl = (photo, width) =>
  `https://res.cloudinary.com/${cloudName}/image/upload/c_limit,w_${width},q_auto,f_auto/v${photo.version}/${photo.public_id}`;

function toMemory(photo) {
  const custom = photo.context?.custom || {};
  return { id: photo.public_id, src: photoUrl(photo, 640), full: photoUrl(photo, 1600), contributor: custom.guest || '',
    alt: { en: custom.guest ? `A photo shared by ${custom.guest}` : 'A photo shared by a guest', yo: custom.guest ? `Fọ́tò tí ${custom.guest} pín` : 'Fọ́tò tí àlejò kan pín' },
    created: photo.created_at };
}

// Needs "Resource list" unrestricted in Cloudinary security settings. Returns [] until the first upload exists.
export async function fetchGuestPhotos() {
  const res = await fetch(`https://res.cloudinary.com/${cloudName}/image/list/${PHOTO_TAG}.json?t=${Math.floor(Date.now() / 30000)}`);
  if (res.status === 404) return [];
  if (!res.ok) throw new Error(`list ${res.status}`);
  const { resources = [] } = await res.json();
  return resources.sort((a, b) => b.created_at.localeCompare(a.created_at)).map(toMemory);
}

// Phone photos are shrunk to 2000px JPEG before upload: faster on venue data, and well under the size cap.
export async function compressImage(file) {
  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
    const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale); canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .85));
    return blob && blob.size < file.size ? blob : file;
  } catch {
    return file; // e.g. HEIC on browsers that cannot decode it; Cloudinary converts it instead.
  }
}

const escapeContext = value => value.replace(/[=|\\]/g, '\\$&');

export function uploadPhoto(blob, { name, onProgress }) {
  return new Promise((resolve, reject) => {
    const body = new FormData();
    body.append('file', blob);
    body.append('upload_preset', uploadPreset);
    body.append('tags', PHOTO_TAG);
    if (name) body.append('context', `guest=${escapeContext(name)}`);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`);
    xhr.upload.onprogress = e => e.lengthComputable && onProgress?.(e.loaded / e.total);
    xhr.onload = () => {
      let data = {};
      try { data = JSON.parse(xhr.responseText); } catch { /* keep empty */ }
      if (xhr.status >= 200 && xhr.status < 300) resolve(toMemory(data));
      else reject(new Error(data.error?.message || `upload ${xhr.status}`));
    };
    xhr.onerror = () => reject(new Error('network'));
    xhr.send(body);
  });
}
