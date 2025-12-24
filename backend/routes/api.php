<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\CaftanController;
use App\Http\Controllers\Api\ReservationController;
use App\Http\Controllers\Api\AuthController; // ✅ AJOUT IMPORTANT

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// ==========================================
// 🔓 ROUTES PUBLIQUES (Accessibles sans connexion)
// ==========================================

// Authentification
Route::post('/register', [AuthController::class, 'register']); // S'inscrire
Route::post('/login', [AuthController::class, 'login']);       // Se connecter

// Caftans
Route::get('/caftans', [CaftanController::class, 'index']);

// Réservations
Route::post('/reservations', [ReservationController::class, 'store']); // Créer une commande
Route::get('/reservations', [ReservationController::class, 'index']);  // Voir les commandes


// ==========================================
// 🔒 ROUTES PROTÉGÉES (Connexion requise)
// ==========================================
// Tout ce qui est ici nécessite d'avoir un Token valide

Route::middleware('auth:sanctum')->group(function () {
    
    // Se déconnecter
    Route::post('/logout', [AuthController::class, 'logout']);

    // Récupérer les infos de l'utilisateur connecté
    Route::get('/user', [AuthController::class, 'user']);
});
