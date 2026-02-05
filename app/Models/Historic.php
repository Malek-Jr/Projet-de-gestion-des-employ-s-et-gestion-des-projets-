<?php


namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Historic extends Model
{
    public $timestamps = false; 
    protected $table = 'historic';

    protected $fillable = ['typeh', 'descr', 'dateh', 'emp'];
}

