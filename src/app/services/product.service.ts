import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient){}

  getAllProducts(){
    return this.http.get("http://localhost:8083/products");
  }

  getProductById(id: number) {
    return this.http.get(`http://localhost:8083/products/${id}`);
  }

  searchProducts(keyword: string) {
    return this.http.get(`http://localhost:8083/products?name_like=${keyword}`);
  }

  deleteProduct(product: any) {
    return this.http.delete("http://localhost:8083/products/" + product.id);
  }
}
