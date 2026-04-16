import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product.service';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  const API = 'http://localhost:8083/products';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });
    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('getAllProducts should GET /products', () => {
    const mock = [{ id: 1, name: 'Test', price: 10 }];
    service.getAllProducts().subscribe(data => expect(data).toEqual(mock));
    httpMock.expectOne(API).flush(mock);
  });

  it('searchProducts should GET with keyword param', () => {
    service.searchProducts('phone').subscribe();
    httpMock.expectOne(`${API}?name_like=phone`).flush([]);
  });

  it('deleteProduct should DELETE by id', () => {
    service.deleteProduct({ id: 5 }).subscribe();
    httpMock.expectOne(`${API}/5`).flush({});
  });
});
