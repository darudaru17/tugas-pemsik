// show()
const show = () => {
  mahasiswaList.mahasiswa.forEach((mhs) => {
    console.log(
      `NIM: ${mhs.nim}, Nama: ${mhs.nama}, Status: ${mhs.status ? "Aktif" : "Tidak Aktif"}`,
    );
    console.log("Mata Kuliah:");
    mhs.matkul.forEach((mk) => {
      const matkulName = mataKuliahList.mataKuliah.find(
        (m) => m.kode === mk.matkulId,
      ).nama;
      console.log(
        `- ${matkulName}: Tugas ${mk.tugas}, UTS ${mk.uts}, UAS ${mk.uas}`,
      );
    });
  });
};

show();

// add()
const add = (mahasiswa) => mahasiswaList.mahasiswa.push(mahasiswa);

add({
  nim: "22003",
  nama: "Andi Setiawan",
  status: true,
  matkul: [{ matkulId: "MK003", tugas: 88, uts: 85, uas: 90 }],
});

console.log(mahasiswaList);

// update()
const update = (nim, dataBaru) => {
  mahasiswaList.mahasiswa = mahasiswaList.mahasiswa.map((m) =>
    m.nim === nim ? { ...m, ...dataBaru } : m,
  );
};

update("22001", { status: false });
console.log(mahasiswaList);

// delete()
const deleteById = (nim) => {
  mahasiswaList.mahasiswa = mahasiswaList.mahasiswa.filter(
    (m) => m.nim !== nim,
  );
};

deleteById("22002");
console.log(mahasiswaList);

// totalNilai()
const totalNilai = (nim) => {
  const mahasiswa = mahasiswaList.mahasiswa.find((m) => m.nim === nim);
  if (!mahasiswa) return "Mahasiswa tidak ditemukan";

  return mahasiswa.matkul.map((mk) => {
    const total = mk.tugas + mk.uts + mk.uas;
    return { matkulId: mk.matkulId, total };
  });
};

console.log(totalNilai("22001"));

// kategoriNilai()
const kategoriNilai = (nilai) => {
  if (nilai >= 85) return "A";
  if (nilai >= 75) return "B";
  if (nilai >= 65) return "C";
  if (nilai >= 50) return "D";
  return "E";
};

console.log(kategoriNilai(88)); // Output: A
console.log(kategoriNilai(72)); // Output: B

// IPS()
const IPS = (nim) => {
  const mahasiswa = mahasiswaList.mahasiswa.find((m) => m.nim === nim);
  if (!mahasiswa) return "Mahasiswa tidak ditemukan";

  const totalSks = mahasiswa.matkul.reduce((sum, mk) => {
    const matkul = mataKuliahList.mataKuliah.find(
      (m) => m.kode === mk.matkulId,
    );
    return sum + matkul.sks;
  }, 0);

  const totalNilai = mahasiswa.matkul.reduce((sum, mk) => {
    const total = mk.tugas * 0.3 + mk.uts * 0.3 + mk.uas * 0.4;
    const matkul = mataKuliahList.mataKuliah.find(
      (m) => m.kode === mk.matkulId,
    );
    return sum + total * matkul.sks;
  }, 0);

  return (totalNilai / totalSks).toFixed(2);
};

console.log(`IPS Mahasiswa 22001: ${IPS("22001")}`);

// jumlahMahasiswa
const jumlahMahasiswa = () => mahasiswaList.mahasiswa.length;
console.log(`Jumlah Mahasiswa: ${jumlahMahasiswa()}`);

// sortByNIM()
const sortByNIM = () =>
  mahasiswaList.mahasiswa.sort((a, b) => a.nim.localeCompare(b.nim));

sortByNIM();
console.log(mahasiswaList);

// jumlahAktifTidak()
const jumlahAktifTidak = () => {
  return {
    aktif: mahasiswaList.mahasiswa.filter((m) => m.status).length,
    tidakAktif: mahasiswaList.mahasiswa.filter((m) => !m.status).length,
  };
};

console.log(jumlahAktifTidak());
