<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
   public function up()
{
    Schema::create('caftans', function (Blueprint $table) {
        $table->id();
        $table->string('nom');             // Nom du Caftan
        $table->text('description')->nullable(); // Description
        $table->decimal('prix_jour', 8, 2); // Prix par jour (ex: 150.00)
        $table->string('taille');          // S, M, L, XL
        $table->string('image')->nullable(); // Chemin de la photo
        $table->boolean('disponible')->default(true); // Est-il loué ?
        $table->timestamps();
    });
}
};
