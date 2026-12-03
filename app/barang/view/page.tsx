'use client';
import axios from 'axios';
import Link from 'next/link';
import { useEffect, useState } from 'react';

// buatkan interface untuk field barang
interface Barang {
  id: number;
  kode: string;
  nama: string;
  harga: number;
  stok: number;
}

export default function ViewPage() {
  // buat useState untuk menampung data api barang (get)
  const [barang, setBarang] = useState<Barang[]>([]);

  // buat useEffect untuk menampilkan data barang
  useEffect(() => {
    // buat arrow function untuk menampilkan data barang
    const getBarang = async () => {
      // tampilkan api get barang
      const response = await axios.get('http://localhost:3000/api/barang');

      // simpan data barang ke state barang
      setBarang(response.data.data);
    };

    // panggil fungsi getBarang
    getBarang();
  }, []);

  //buat fungsi untuk format rupiah//
  const formatRupiah = (angka:number) => {
    return new Intl.NumberFormat("id-ID", {
      //style:"currency",
      currency: "IDR",
    }).format(angka);
  };

  return (
    <>
      <div className="text-xl font-bold">TAMPIL BARANG</div>
      {/*buat tombol tambah data*/}
      <div className="my-5 lg:text-right md:text-left text-center">
       {/* <a href="./add" className="btn btn-active btn-success text-white">Tambah Data</a>*/}
        <Link href="./add" className="btn btn-active btn-success text-white sm:w-auto w-full">Tambah Data</Link>
      </div>
 
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          {/* head */}
          <thead>
            <tr className="text-slate-700 text-center">
              <th className="border border-rose-800 px-4 py-2">Kode</th>
              <th className="border border-rose-800 px-4 py-2">Nama</th>
              <th className="border border-rose-800 px-4 py-2">Harga (Rp)</th>
              <th className="border border-rose-800 px-4 py-2">Stok</th>
            </tr>
          </thead>

          <tbody>
            {/* tampilkan data barang dari state barang */}
            {barang.map((item) => (
              <tr key={item.id} className="hover:bg-amber-100">
                <td className="text-center w-[5%] border border-rose-800 px-4 py-2">{item.kode}</td>
                <td className="w-[70%] border border-rose-800 px-4 py-2">{item.nama}</td>
                <td className="text-right w-[15%] border border-rose-800 px-4 py-2">{formatRupiah(item.harga)}</td>
                <td className="text-center w-[10%] border border-rose-800 px-4 py-2">{formatRupiah(item.stok)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}