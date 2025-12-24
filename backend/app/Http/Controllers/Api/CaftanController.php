<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request; // ⚠️ Très important : Cet import est nécessaire
use App\Models\Caftan;       // ⚠️ Assure-toi d'avoir importé ton modèle

class CaftanController extends Controller
{
    // 👇 C'EST ICI QU'IL FALLAIT AJOUTER (Request $request)
    public function index(Request $request)
    {
        // On commence une requête vide
        $query = Caftan::query();

        // 1. Recherche par mot-clé (Nom)
        if ($request->filled('search')) {
            $searchTerm = $request->search;
            $query->where('nom', 'like', "%{$searchTerm}%");
        }

        // 2. Filtre par Taille
        if ($request->filled('taille')) {
            $query->where('taille', $request->taille);
        }

        // 3. Filtre par Prix Maximum
        if ($request->filled('prix_max')) {
            $query->where('prix_jour', '<=', $request->prix_max);
        }

        // On exécute la requête filtrée
        $caftans = $query->orderBy('created_at', 'desc')->get();

        return response()->json($caftans);
    }
}
