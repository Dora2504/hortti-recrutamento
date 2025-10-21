import { useState, useEffect } from 'react';
import { Product } from '../types/product';

export default function ProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('ASC');

  useEffect(() => {
    fetchProducts();
  }, [search, sortBy, sortOrder]);

  const fetchProducts = async () => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (sortBy) params.append('sortBy', sortBy);
    if (sortOrder) params.append('sortOrder', sortOrder);

    const response = await fetch(`http://localhost:3000/products?${params}`);
    const data = await response.json();
    setProducts(data);
  };

  const deleteProduct = async (id: number) => {
    const token = localStorage.getItem('token');
    await fetch(`http://localhost:3000/products/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    fetchProducts();
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Cantinho Verde - Produtos</h1>
      
      {/* Filtros e Busca */}
      <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          placeholder="Pesquisar produtos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded col-span-2"
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="name">Nome</option>
          <option value="price">Preço</option>
          <option value="stock">Estoque</option>
          <option value="category">Categoria</option>
        </select>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as 'ASC' | 'DESC')}
          className="border p-2 rounded"
        >
          <option value="ASC">Crescente</option>
          <option value="DESC">Decrescente</option>
        </select>
      </div>

      {/* Lista de Produtos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition-shadow">
            <img
              src={product.imageUrl || '/placeholder.jpg'}
              alt={product.name}
              className="w-full h-48 object-cover rounded mb-4"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/placeholder.jpg';
              }}
            />
            <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
            <div className="space-y-1">
              <p className="text-gray-600 capitalize">
                <span className="font-medium">Categoria:</span> {product.category}
              </p>
              <p className="text-green-600 font-bold">
                <span className="font-medium text-gray-600">Preço:</span> R$ {product.price}
              </p>
              <p className="text-blue-600">
                <span className="font-medium text-gray-600">Estoque:</span> {product.stock} unidades
              </p>
              {product.weight && (
                <p className="text-gray-600">
                  <span className="font-medium">Peso:</span> {product.weight}g
                </p>
              )}
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => deleteProduct(product.id)}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition-colors"
              >
                Excluir
              </button>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition-colors">
                Editar
              </button>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          Nenhum produto encontrado
        </div>
      )}
    </div>
  );
}