<?php

namespace App\Filament\Resources;

use App\Filament\Resources\CaftanResource\Pages;
use App\Models\Caftan;
use Filament\Forms;
use Filament\Resources\Form;
use Filament\Resources\Resource;
use Filament\Resources\Table;
use Filament\Tables;
// Imports pour les colonnes du tableau
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\IconColumn; 

class CaftanResource extends Resource
{
    protected static ?string $model = Caftan::class;

    protected static ?string $navigationIcon = 'heroicon-o-collection';

    // 1. LE FORMULAIRE (Pour Créer/Modifier)
    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('nom')
                    ->required()
                    ->maxLength(255),
                
                Forms\Components\TextInput::make('taille')
                    ->required()
                    ->placeholder('Ex: M, 38, 40...'),

                Forms\Components\TextInput::make('prix_jour')
                    ->required()
                    ->numeric()
                    ->prefix('DH'),

                Forms\Components\Textarea::make('description'),

                Forms\Components\Toggle::make('disponible')
                    ->default(true),

                Forms\Components\FileUpload::make('image')
                    ->image()
                    ->directory('caftans'),
            ]);
    }

    // 2. LE TABLEAU (La liste que tu vois dans l'admin)
    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                ImageColumn::make('image')
                    ->label('Photo')
                    ->circular(),

                TextColumn::make('nom')
                    ->sortable()
                    ->searchable()
                    ->weight('bold'),

                TextColumn::make('prix_jour')
                    ->label('Prix / Jour')
                    ->money('mad')
                    ->sortable(),

                TextColumn::make('taille')
                    ->label('Taille'),

                IconColumn::make('disponible')
                    ->boolean()
                    ->label('Dispo ?')
                    ->trueIcon('heroicon-o-check-circle')
                    ->falseIcon('heroicon-o-x-circle'),
                
                TextColumn::make('created_at')
                    ->dateTime('d/m/Y')
                    ->label('Ajouté le')
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
                Tables\Actions\DeleteAction::make(),
            ])
            ->bulkActions([
                Tables\Actions\DeleteBulkAction::make(),
            ]);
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
            'index' => Pages\ListCaftans::route('/'),
            'create' => Pages\CreateCaftan::route('/create'),
            'edit' => Pages\EditCaftan::route('/{record}/edit'),
        ];
    }    
}