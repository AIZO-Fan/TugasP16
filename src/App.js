import React, { useState, useEffect } from "react";
import "./App.css";
import initialData from "./data/dataKK.json";

function App() {

  const [dataKK, setDataKK] = useState([]);

  const [form, setForm] = useState({
    noKK: "",
    kepalaKeluarga: "",
    alamat: "",
    rt: "",
    rw: "",
    kelurahan: "",
    kecamatan: "",
  });
  const [isEdit, setIsEdit] = useState(false);

useEffect(() => {
  const stored = localStorage.getItem("dataKK");
  if (stored && stored !== "[]") {
    setDataKK(JSON.parse(stored));
  } else {
    console.log("📂 Memuat data dari file JSON:", initialData);
    setDataKK(initialData);
    localStorage.setItem("dataKK", JSON.stringify(initialData)); 
  }
}, []);

  useEffect(() => {
    localStorage.setItem("dataKK", JSON.stringify(dataKK));
  }, [dataKK]);

  const resetForm = () => {
    setForm({
      noKK: "",
      kepalaKeluarga: "",
      alamat: "",
      rt: "",
      rw: "",
      kelurahan: "",
      kecamatan: "",
    });
    setIsEdit(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.noKK || !form.kepalaKeluarga) {
      alert("No KK dan Kepala Keluarga wajib diisi!");
      return;
    }

    if (isEdit) {
      const updated = dataKK.map((item) =>
        item.noKK === form.noKK ? form : item
      );
      setDataKK(updated);
      setIsEdit(false);
    } else {
      setDataKK([...dataKK, form]);
    }

    resetForm();
  };

  const handleDelete = (noKK) => {
    if (window.confirm("Yakin ingin menghapus data ini?")) {
      setDataKK(dataKK.filter((item) => item.noKK !== noKK));
    }
  };

  const handleEdit = (item) => {
    setForm(item);
    setIsEdit(true);
  };

  return (
    <div className="App">
      <h1>📋 Data Kartu Keluarga</h1>

      <form onSubmit={handleSubmit} className="form-container">
        <input
          type="text"
          placeholder="No KK"
          value={form.noKK}
          onChange={(e) => setForm({ ...form, noKK: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Kepala Keluarga"
          value={form.kepalaKeluarga}
          onChange={(e) =>
            setForm({ ...form, kepalaKeluarga: e.target.value })
          }
          required
        />
        <input
          type="text"
          placeholder="Alamat"
          value={form.alamat}
          onChange={(e) => setForm({ ...form, alamat: e.target.value })}
        />
        <input
          type="text"
          placeholder="RT"
          value={form.rt}
          onChange={(e) => setForm({ ...form, rt: e.target.value })}
        />
        <input
          type="text"
          placeholder="RW"
          value={form.rw}
          onChange={(e) => setForm({ ...form, rw: e.target.value })}
        />
        <input
          type="text"
          placeholder="Kelurahan"
          value={form.kelurahan}
          onChange={(e) => setForm({ ...form, kelurahan: e.target.value })}
        />
        <input
          type="text"
          placeholder="Kecamatan"
          value={form.kecamatan}
          onChange={(e) => setForm({ ...form, kecamatan: e.target.value })}
        />

        <button type="submit">{isEdit ? "Update Data" : "Tambah Data"}</button>
        {isEdit && (
          <button type="button" onClick={resetForm}>
            Batal
          </button>
        )}
      </form>

      <table>
        <thead>
          <tr>
            <th>No KK</th>
            <th>Kepala Keluarga</th>
            <th>Alamat</th>
            <th>RT/RW</th>
            <th>Kelurahan</th>
            <th>Kecamatan</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          {dataKK.length === 0 ? (
            <tr>
              <td colSpan="7">Belum ada data</td>
            </tr>
          ) : (
            dataKK.map((item) => (
              <tr key={item.noKK}>
                <td>{item.noKK}</td>
                <td>{item.kepalaKeluarga}</td>
                <td>{item.alamat}</td>
                <td>
                  {item.rt}/{item.rw}
                </td>
                <td>{item.kelurahan}</td>
                <td>{item.kecamatan}</td>
                <td>
                  <button onClick={() => handleEdit(item)}>Edit</button>
                  <button onClick={() => handleDelete(item.noKK)}>Hapus</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
