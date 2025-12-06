<?php

class login extends Controller
{
    public function index()
    {
        $data['judul'] = 'Login';
        $this->view('login/login', $data);
    }

    public function proses(){
        if($this->model('login_model')->proseslogin($_POST)>0){
            //Sebelum diredirect kita set dulu Notifikasinya
            Flashnotif::setFlash('Berhasil','Ditambah','alert alert-success');
            header('Location:'. BASEURL .'/mahasiswa');
            exit;
        } else{
            //Jika Flash Notifikasinya Gagal
            Flashnotif::setFlash('Gagal','Ditambah','alert alert-danger');
            header('Location:'. BASEURL .'/mahasiswa');
            exit;
        }
    }
}
