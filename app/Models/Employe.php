<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\Factories\HasFactory;


class Employe extends Model
{
    use HasFactory;
    public $timestamps = false;
    // Nom de la table (si différent de 'employes')
    protected $table = 'userss'; 

    // Attributs que tu souhaites mass-assignable (pour éviter les erreurs de sécurité)
    protected $fillable = [
        'identi', 'nom', 'prenom', 'mdp', 'fonction', 'datecre', 'datemodif', 'auteur', 'email',
    ];

    // Pour définir les types de données
    protected $casts = [
        'datecre' => 'datetime',
        'datemodif' => 'datetime',
    ];
}
