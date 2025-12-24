<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
         Schema::create('reservations', function (Blueprint $table) {
        $table->id();
        // On lie la réservation à un caftan spécifique
        $table->foreignId('caftan_id')->constrained()->onDelete('cascade');
        
        // Infos du client (on fait simple pour l'instant sans compte utilisateur obligatoire)
        $table->string('nom_client');
        $table->string('telephone');
        
        // Dates
        $table->date('date_debut');
        $table->date('date_fin');
        
        // Statut de la demande
        $table->string('statut')->default('en_attente'); // en_attente, validée, refusée
        
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('reservations');
    }
};
