<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Reservation;
use Illuminate\Support\Facades\Validator;

class ReservationController extends Controller
{


       public function index()
    {
        // On récupère les réservations du plus récent au plus ancien
        // 'with(caftan)' permet de récupérer aussi les infos du caftan (nom, image) associé !
        $reservations = Reservation::with('caftan')
                        ->orderBy('created_at', 'desc')
                        ->get();

        return response()->json($reservations);
    }

    
    public function store(Request $request)
    {
        // 1. Validation des données
        $validator = Validator::make($request->all(), [
            'caftan_id' => 'required|exists:caftans,id',
            'nom_client' => 'required|string|max:255',
            'telephone' => 'required|string|max:20',
            'date_debut' => 'required|date',
            'date_fin' => 'required|date|after_or_equal:date_debut',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // 2. Création de la réservation
        $reservation = Reservation::create([
            'caftan_id' => $request->caftan_id,
            'nom_client' => $request->nom_client,
            'telephone' => $request->telephone,
            'date_debut' => $request->date_debut,
            'date_fin' => $request->date_fin,
            'statut' => 'en_attente' // Par défaut
        ]);

        // 3. Réponse JSON
        return response()->json([
            'message' => 'Réservation reçue avec succès !',
            'data' => $reservation
        ], 201);
    }
}
