import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './product.entity';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async findAll(search?: string, sortBy?: string, sortOrder?: 'ASC' | 'DESC'): Promise<Product[]> {
    const query = this.productRepository.createQueryBuilder('product');
    
    if (search) {
      query.where('product.name ILIKE :search', { search: `%${search}%` });
    }
    
    if (sortBy && ['name', 'price', 'stock', 'category'].includes(sortBy)) {
      query.orderBy(`product.${sortBy}`, sortOrder || 'ASC');
    } else {
      query.orderBy('product.name', 'ASC');
    }
    
    return query.getMany();
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({ where: { id } });
    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return product;
  }

  async create(productData: Partial<Product>): Promise<Product> {
    const product = this.productRepository.create(productData);
    return this.productRepository.save(product);
  }

  async update(id: number, productData: Partial<Product>): Promise<Product> {
    await this.productRepository.update(id, productData);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.productRepository.delete(id);
  }

  // Novo método para atualizar imagem (se quiser adicionar imageUrl posteriormente)
  async updateImage(id: number, imageUrl: string): Promise<Product> {
    await this.productRepository.update(id, { imageUrl });
    return this.findOne(id);
  }
}