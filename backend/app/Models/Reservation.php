<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'caftan_id',    // <--- C'EST CETTE LIGNE QUI MANQUAIT !
        'nom_client',
        'telephone',
        'date_debut',
        'date_fin',
        'statut',
    ];

    public function caftan()
    {
        return $this->belongsTo(Caftan::class);
    }
}
