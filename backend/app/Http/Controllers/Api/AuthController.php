<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    // 1. INSCRIPTION (Register)
    public function register(Request $request)
    {
        // On valide les données reçues
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // On crée l'utilisateur dans la base de données
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password), // On crypte le mot de passe
        ]);

        // On génère son premier token (sa clé d'accès)
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Utilisateur créé avec succès',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user
        ], 201);
    }

    // 2. CONNEXION (Login)
    public function login(Request $request)
    {
        // On vérifie si l'email et le mot de passe correspondent
        if (!Auth::attempt($request->only('email', 'password'))) {
            return response()->json(['message' => 'Email ou mot de passe incorrect'], 401);
        }

        // Si c'est bon, on récupère l'utilisateur
        $user = User::where('email', $request->email)->firstOrFail();
        
        // On lui donne un nouveau token
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user
        ]);
    }

    // 3. DÉCONNEXION (Logout)
    public function logout(Request $request)
    {
        // On supprime le token actuel (il ne pourra plus être utilisé)
        $request->user()->currentAccessToken()->delete();
        return response()->json(['message' => 'Déconnecté avec succès']);
    }
    
    // 4. INFO UTILISATEUR (Optionnel, pour tester)
    public function user(Request $request)
    {
        return $request->user();
    }
}
