<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    // Si ta clé primaire est différente de "id"
    protected $primaryKey = 'id';

    // Si la clé primaire n'est pas un entier auto-incrémenté
    public $incrementing = true;

    // Si la clé primaire est de type string (ex. identi), tu peux changer ici
    // protected $primaryKey = 'identi';
    // public $incrementing = false;
    // protected $keyType = 'string';

    protected $table = 'userss'; // par défaut, Laravel prend le nom du modèle au pluriel, mais tu peux le préciser

    protected $fillable = [
        'nom',
        'prenom',
        'identi',
        'mdp',
        'fonction',
        'datecre',
        'datemodif',
        'auteur',
        'email',
    ];

    protected $hidden = [
        'mdp',
    ];

    protected $casts = [
        'datecre' => 'datetime',
        'datemodif' => 'datetime',
    ];

    // Pour que Laravel utilise 'mdp' comme mot de passe pour l'auth
    public function getAuthPassword()
    {
        return $this->mdp;
    }
}
