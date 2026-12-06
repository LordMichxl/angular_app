import { Component, OnInit } from '@angular/core';
import { Product } from '../services/product';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.html',
  styleUrl: './products.css',
  standalone: true,
})
export class Products implements OnInit {
  products: any;
  constructor(private productService: Product) {}
  ngOnInit() {
    this.getAllProducts();
  }

  getAllProducts() : void {
    this.productService.getAllProducts().subscribe({
       next : resp => {
          this.products = resp;
          },
          error : err => {
            console.log(err);
          }
      }
    );
  }

  protected handleDelete(product: any) {
    let v = confirm('êtes vous sure de vouloir supprimer?');
    if (v == true) {
      this.productService.deleteProduct(product).subscribe({
        next : value => {
          this.getAllProducts();
          },
          error : err => {
            console.log(err);
          }
      });
    }
  }
}
