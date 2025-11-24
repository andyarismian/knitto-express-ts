export type TransaksiRequest = {
    idUser: never;
    idBarang: number,
    jumlah: number,
    total: number
};

export type laporanPerUSer = {
    userName: string,
    totalTransaksi: number,
    totalBarangTerbeli: number,
    totalPendapatan: number
}

export type laporanPerbarang = {
    namaBarang: string,
    totalTerjual: number,
    totalPendapatan: number
}

export type TransaksiLaporan = {
    userTransaksiTerbanyak: string,
    BarangTerjualTerbanyak: string,
    totalPendapatan: number,
    laporanPerUSer: Array<laporanPerUSer>,
    laporanPerbarang: Array<laporanPerbarang>
};