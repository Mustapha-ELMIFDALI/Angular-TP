import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {

  products: any[] = [];
  keyword: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (resp: any) => {
        this.products = resp;
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  handleSearch(): void {
    this.productService.searchProducts(this.keyword).subscribe({
      next: (resp: any) => {
        this.products = resp;
      },
      error: (err: any) => {
        console.log(err);
      }
    });
  }

  handleDelete(product: any): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(product).subscribe({
        next: () => {
          this.getAllProducts();
        },
        error: (err: any) => {
          console.log(err);
        }
      });
    }
  }
}
