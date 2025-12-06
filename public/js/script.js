//Ketika dok / halaman sudah siap maka script ini akan di jalankan
$(function(){
    //Buat event Ketika tombol Edit Diclik Tambah Data
    $('.tambahData').on('click', function(){
        $('#labelModal').html('Tambah Data Mahasiswa');
        $('.modal-footer button[type=submit]').html('Tambah Data');
        $('.modal-body form').attr('action', 'http://localhost/mvcphp/public/mahasiswa/tambah');
        //Agar ketika diklik tambah data Form menjadi Kosong
        $('#nimmhs').val('');
        $('#namamhs').val('');
        $('#tlahir').val('');
        $('#prodi').val('');
    });
    //Buat event Ketika tombol Edit Diclik Edit Data
    $('.tampilModalEdit').on('click', function(){
        $('#labelModal').html('Ubah Data Mahasiswa');
        $('.modal-footer button[type=submit]').html('Ubah Data');
        //Merubah Atribut Action pada Form Input
        $('.modal-body form').attr('action', 'http://localhost/mvcphp/public/mahasiswa/ubah');

        //Variabel untuk memanggil data NIM
        const nim=$(this).data('nim');
        $.ajax({
            //Ambil data ke URL mana
            url:'http://localhost/mvcphp/public/mahasiswa/EditMhs',
            data: {nim : nim},
            method: 'POST',
            dataType:'json',
            success: function(data){
                $('#nimmhs').val(data.nim);
                $('#namamhs').val(data.nama);
                $('#tlahir').val(data.tempatlahir);
                $('#prodi').val(data.prodi);
                $('#nim').val(data.nim);
            }
        });
    });
});
