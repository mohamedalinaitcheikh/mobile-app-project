<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Caftan extends Model
{
    use HasFactory;

    // C'est ici qu'on autorise l'enregistrement des données
    protected $fillable = [
        'nom',
        'taille',
        'prix_jour',
        'description',
        'disponible',
        'image',
    ];
}