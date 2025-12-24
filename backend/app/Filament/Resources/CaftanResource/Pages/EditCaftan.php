<?php

namespace App\Filament\Resources\CaftanResource\Pages;

use App\Filament\Resources\CaftanResource;
use Filament\Pages\Actions;
use Filament\Resources\Pages\EditRecord;

class EditCaftan extends EditRecord
{
    protected static string $resource = CaftanResource::class;

    protected function getActions(): array
    {
        return [
            Actions\DeleteAction::make(),
        ];
    }
}
