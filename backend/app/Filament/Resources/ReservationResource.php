<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ReservationResource\Pages;
use App\Models\Reservation;
use Filament\Forms;
use Filament\Resources\Form;
use Filament\Resources\Resource;
use Filament\Resources\Table;
use Filament\Tables;

// Ajouts pour les composants du formulaire et de la table
use Filament\Forms\Components\DatePicker;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\TextInput;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\BadgeColumn;


class ReservationResource extends Resource
{
    protected static ?string $model = Reservation::class;

    protected static ?string $navigationIcon = 'heroicon-o-calendar'; // Une icône de calendrier, c'est mieux !

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Select::make('caftan_id')
                    ->relationship('caftan', 'nom') // On utilise bien 'nom' comme tu l'as défini
                    ->required(),
                TextInput::make('nom_client')->required()->label('Nom du client'),
                TextInput::make('telephone')->tel()->required()->label('Téléphone'),
                DatePicker::make('date_debut')->required()->label('Date début'),
                DatePicker::make('date_fin')->required()->label('Date fin'),
                Select::make('statut')
                    ->options([
                        'en_attente' => 'En attente',
                        'validee' => 'Validée',
                        'refusee' => 'Refusée',
                    ])
                    ->default('en_attente')
                    ->required(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('id')->sortable(),
                TextColumn::make('caftan.nom')->label('Caftan'), // Affiche le nom du caftan
                TextColumn::make('nom_client')->searchable()->label('Client'),
                TextColumn::make('date_debut')->date()->label('Début'),
                TextColumn::make('date_fin')->date()->label('Fin'),
                BadgeColumn::make('statut')
                    ->colors([
                        'warning' => 'en_attente',
                        'success' => 'validee',
                        'danger' => 'refusee',
                    ]),
                TextColumn::make('created_at')->since()->label('Reçu il y a'),
            ])
            ->defaultSort('created_at', 'desc'); // Les dernières commandes en haut
    }
    
    public static function getRelations(): array
    {
        return [
            //
        ];
    }
    
    public static function getPages(): array
    {
        return [
            'index' => Pages\ListReservations::route('/'),
            'create' => Pages\CreateReservation::route('/create'),
            'edit' => Pages\EditReservation::route('/{record}/edit'),
        ];
    }    
}