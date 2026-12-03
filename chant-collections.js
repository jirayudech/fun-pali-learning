// Collections reference canonical packs, so switching collections never copies progress.
export const publicCollections = [
  ['kathina', 'กฐิน'], ['seven', '7 ตำนาน'], ['twelve', '12 ตำนาน'],
];

export function packInCollection(pack, collection) {
  return (pack.collections || [pack.collection]).includes(collection);
}

export function collectionPacks(packs, collection) {
  return packs.filter(pack => packInCollection(pack, collection))
    .sort((a, b) => (a.collectionOrder?.[collection] ?? 1000) - (b.collectionOrder?.[collection] ?? 1000));
}

export function collectionForPack(pack, preferred) {
  return packInCollection(pack, preferred) ? preferred : (pack.collections?.[0] || pack.collection);
}
