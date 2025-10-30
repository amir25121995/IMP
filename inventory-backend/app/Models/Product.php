<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = ['user_id','name','stock_quantity','status'];

    protected $appends = ['stock_status'];

    public function variants()
    {
        return $this->hasMany(ProductVariant::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // convenience accessor
    public function getStockStatusAttribute()
    {
        return $this->stock_quantity > 0 ? 'In Stock' : 'Out of Stock';
    }
}
