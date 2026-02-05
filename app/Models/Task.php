<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    protected $table = 'task'; // facultatif si le nom correspond déjà

    protected $fillable = [
        'idp',
        'membres',
        'title',
        'descriptionn',
        'deadline',
        'datecre',
        'datemodif',
        'priority',
        'statuss',
        'auteur',
    ];

    public $timestamps = false; // sauf si ta table a bien des colonnes `created_at` et `updated_at`
}
