<?php
 
$serverName = "adres_serwera_mssql, numer_portu";
 
$connectionInfo = array( "Database"=>"nazwa_bazy_danych",
                         "UID"=>"nazwa_uzytkownika_bazy_danych",
                         "PWD"=>"haslo");

$conn = sqlsrv_connect( $serverName, $connectionInfo);
 
if( $conn === false )
{
    die( print_r( sqlsrv_errors(), true));
}
 
//Przykładowe zapytanie zwracające zawartość tabeli

$wynik = sqlsrv_query($conn, "SELECT * FROM nazwa_tabeli");
if($wynik === false) {
    die( print_r( sqlsrv_errors(), true));
}
while( $row = sqlsrv_fetch_array($wynik, SQLSRV_FETCH_ASSOC) ) {
    echo $row['nazwa_kolumny1'].", ".$row['nazwa_kolumny2']."<br />";
}

?>