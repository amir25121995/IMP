# IMP — Inventory Management Panel

**Project**: Inventory Management Panel (Laravel backend + React (Vite) frontend)  
**Author**: Amir Ali  
**Repo**: https://github.com/amir25121995/IMP.git

---

## Overview

This repository contains a complete Inventory Management Panel built with:
- **Backend**: Laravel (API + Sanctum authentication)
- **Frontend**: React (Vite)
- **Database**: MySQL

The project demonstrates a full-stack implementation suitable for interviews or learning. It allows users to register, log in, and manage products with stock tracking and variants.

---

## Folder Structure

```
IMP/
├── inventory-backend/      # Laravel API
└── inventory-frontend/     # React + Vite frontend
```

---

## Features

- User Registration and Login (Laravel Sanctum)
- Product CRUD (Create, Read, Update, Delete)
- Product Variants management
- Token-based authentication
- Modal form for add/edit products
- Clean UI built with React + custom CSS
- API integration between frontend and backend

---

## Requirements

- PHP >= 8.0
- Composer
- MySQL (or XAMPP / Laragon)
- Node.js >= 16
- NPM
- Git

---

## Setup Instructions

### 1️⃣ Backend (Laravel)
```bash
cd inventory-backend
composer install
cp .env.example .env
php artisan key:generate
```

### Update `.env`
Set your database credentials (MySQL):
```
DB_DATABASE=inventory_db
DB_USERNAME=root
DB_PASSWORD=
```

### Run migrations and seeders
```bash
php artisan migrate --seed
```

### Start Laravel server
```bash
php artisan serve
# Runs at http://localhost:8000
```

---

### 2️⃣ Frontend (React + Vite)
```bash
cd inventory-frontend
npm install
npm run dev
# Runs at http://localhost:5174
```

Make sure your Laravel API is running at `http://localhost:8000`.

---

## Sample Seeder

Add `database/seeders/TestSeeder.php` in Laravel:

```php
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Support\Facades\Hash;

class TestSeeder extends Seeder
{
    public function run()
    {
        $user = User::create([
            'name' => 'Demo User',
            'email' => 'amir@gmail.com',
            'password' => Hash::make('amir123')
        ]);

        $p1 = Product::create(['user_id'=>$user->id,'name'=>'T-Shirt','stock_quantity'=>20,'status'=>'active']);
        ProductVariant::create(['product_id'=>$p1->id,'variant_name'=>'Red','variant_price'=>'299.00']);
        ProductVariant::create(['product_id'=>$p1->id,'variant_name'=>'Blue','variant_price'=>'349.00']);
    }
}
```

Run seeder:
```bash
php artisan db:seed --class=TestSeeder
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|-----------|-------------|
| POST | `/api/register` | Register new user |
| POST | `/api/login` | Login user |
| POST | `/api/logout` | Logout user |
| GET | `/api/products` | Get all products |
| POST | `/api/products` | Create product |
| PUT | `/api/products/{id}` | Update product |
| DELETE | `/api/products/{id}` | Delete product |

---

## Common Issues

**CORS Error** → Update `config/cors.php` and add:
```php
'allowed_origins' => ['http://localhost:5174'],
```


## Deployment

For production:
```bash
cd inventory-frontend
npm run build
# Build files will be in dist/ folder
```

Serve Laravel API with Apache/Nginx and link the frontend via reverse proxy or static hosting.

---

## Author & Credits

**Developed by:** Amir Ali    
**GitHub:** https://github.com/amir25121995/IMP.git

---

## License
MIT License © 2025 Amir Ali
