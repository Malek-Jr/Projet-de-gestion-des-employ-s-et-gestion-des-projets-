<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Activite extends Model
{
    protected $table = 'activite'; // Nom de la table

    protected $primaryKey = 'i'; // Clé primaire

    

    

    protected $fillable = [
        'i',
        'id',
        'nbcom',
        'nbac',
    ];

    public $timestamps = false; // Si ta table n’a pas de colonnes created_at et updated_at
}
