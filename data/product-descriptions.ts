export const productDescriptions: Record<number, string> = {
  1: "Maskara yang dirancang untuk membantu memberikan tampilan bulu mata lebih bervolume dan panjang.",
  2: "Palet eyeshadow dengan pilihan warna yang beragam untuk menciptakan berbagai tampilan riasan.",
  3: "Bedak tabur halus yang membantu menjaga riasan tetap rapi dan memberikan hasil akhir yang lebih merata.",
  4: "Lipstik merah dengan warna klasik untuk memberikan sentuhan berani pada tampilan riasan.",
  5: "Cat kuku merah dengan warna cerah untuk melengkapi penampilan sehari-hari maupun acara khusus.",
  6: "Parfum unisex dengan karakter aroma yang dirancang untuk digunakan oleh pria maupun wanita.",
  7: "Parfum dengan karakter aroma elegan untuk melengkapi penampilan dalam berbagai kesempatan.",
  8: "Parfum dengan karakter aroma segar dan fruity untuk memberikan kesan ceria.",
  9: "Parfum dengan karakter aroma floral yang memberikan kesan feminin dan elegan.",
  10: "Tempat tidur dengan desain furnitur yang mengutamakan kenyamanan dan tampilan interior yang elegan.",
  11: "Sofa dengan desain elegan yang dapat melengkapi area duduk dan ruang keluarga.",
  12: "Meja samping tempat tidur dengan desain praktis untuk menyimpan barang-barang kecil di dekat tempat tidur.",
};

export function getIndonesianDescription(id: number): string {
  return (
    productDescriptions[id] ??
    "Informasi produk ini dapat digunakan sebagai referensi sebelum menentukan pilihan pembelian."
  );
}
