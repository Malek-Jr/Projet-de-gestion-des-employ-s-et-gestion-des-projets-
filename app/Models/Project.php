<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $table = 'projects'; // ou 'project' si c’est le nom exact
    protected $primaryKey = 'idp'; // la clé primaire de ta table

    public $timestamps = false; // car tu ne veux pas de created_at/updated_at

    protected $fillable = [
        'nomp', 'descr', 'dated', 'datef', 'etat',
        'datecrep', 'datemodifp', 'auteurp', 'membres'
    ];
}
