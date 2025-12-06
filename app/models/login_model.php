<?php

class Mahasiswa_model{  
    private $tabel = 'mahasiswa';//Variabel memanggil nama tabel dalam database
    private $db;

    public function proseslogin($data){
        $queryinsert = "INSERT INTO mahasiswa VALUES (:nim,:nama,:tempatlahir,'','',:prodi)";
        $this->db->query($queryinsert);
        $this->db->bind('nim',$data['nim']);
        $this->db->bind('nama',$data['nama']);
        $this->db->bind('tempatlahir',$data['tempatlahir']);
        $this->db->bind('prodi',$data['prodi']);

        //Eksekusi querynya
        $this->db->execute();
        //Panggil Method untuk menghitung rownya
        return $this->db->rowCount();
    }
}