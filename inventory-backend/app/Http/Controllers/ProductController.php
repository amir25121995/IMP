<?php
namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ProductController extends Controller
{
    public function index(Request $req)
    {
        $perPage = $req->get('per_page', 10);
        $products = Product::with('variants')
                    ->where('user_id', $req->user()->id)
                    ->orderBy('created_at','desc')
                    ->paginate($perPage);
        return response()->json($products);
    }

    public function store(Request $req)
    {
        $data = $req->validate([
            'name'=>'required|string|max:255',
            'stock_quantity'=>'required|integer|min:0',
            'status'=>'required|in:active,inactive',
            'variants'=>'nullable|array',
            'variants.*.variant_name'=>'required_with:variants|string',
            'variants.*.variant_price'=>'required_with:variants|numeric|min:0'
        ]);

        DB::transaction(function() use ($data, $req, &$product) {
            $product = Product::create([
                'user_id'=>$req->user()->id,
                'name'=>$data['name'],
                'stock_quantity'=>$data['stock_quantity'],
                'status'=>$data['status']
            ]);
            foreach($data['variants'] ?? [] as $v){
                $product->variants()->create($v);
            }
        });
        return response()->json($product->load('variants'));
    }

    public function show(Request $req, Product $product)
    {
        $this->authorize('view', $product);
        return response()->json($product->load('variants'));
    }

    public function update(Request $req, Product $product)
    {
        $this->authorize('update', $product);
        $data = $req->validate([
            'name'=>'required|string|max:255',
            'stock_quantity'=>'required|integer|min:0',
            'status'=>'required|in:active,inactive',
            'variants'=>'nullable|array',
            'variants.*.id'=>'nullable|integer',
            'variants.*.variant_name'=>'required_with:variants|string',
            'variants.*.variant_price'=>'required_with:variants|numeric|min:0'
        ]);

        DB::transaction(function() use ($data, $product) {
            $product->update([
                'name'=>$data['name'],
                'stock_quantity'=>$data['stock_quantity'],
                'status'=>$data['status']
            ]);

            // sync variants (simple approach: delete all and recreate)
            $product->variants()->delete();
            foreach($data['variants'] ?? [] as $v){
                $product->variants()->create($v);
            }
        });

        return response()->json($product->load('variants'));
    }

    public function destroy(Request $req, Product $product)
    {
        $this->authorize('delete', $product);
        $product->delete();
        return response()->json(['message'=>'Deleted']);
    }
}
