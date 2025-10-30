<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Support\Facades\Hash;

class DemoDataSeeder extends Seeder
{
    public function run(): void
    {
        // 1️⃣ Create a demo user
        $user = User::create([
            'name' => 'Demo User',
            'email' => 'demo@example.com',
            'password' => Hash::make('password123')
        ]);

        // 2️⃣ Create some demo products
        $products = [
            [
                'name' => 'T-Shirt',
                'stock_quantity' => 20,
                'status' => 'active',
                'variants' => [
                    ['variant_name' => 'Red', 'variant_price' => 299],
                    ['variant_name' => 'Blue', 'variant_price' => 349],
                ],
            ],
            [
                'name' => 'Jeans',
                'stock_quantity' => 15,
                'status' => 'active',
                'variants' => [
                    ['variant_name' => 'Black', 'variant_price' => 899],
                    ['variant_name' => 'Navy', 'variant_price' => 799],
                ],
            ],
            [
                'name' => 'Shoes',
                'stock_quantity' => 10,
                'status' => 'inactive',
                'variants' => [
                    ['variant_name' => 'Size 8', 'variant_price' => 1299],
                    ['variant_name' => 'Size 9', 'variant_price' => 1399],
                ],
            ],
        ];

        foreach ($products as $p) {
            $product = Product::create([
                'user_id' => $user->id,
                'name' => $p['name'],
                'stock_quantity' => $p['stock_quantity'],
                'status' => $p['status'],
            ]);

            foreach ($p['variants'] as $v) {
                ProductVariant::create([
                    'product_id' => $product->id,
                    'variant_name' => $v['variant_name'],
                    'variant_price' => $v['variant_price'],
                ]);
            }
        }

        $this->command->info('✅ Demo user and products seeded successfully!');
    }
}
