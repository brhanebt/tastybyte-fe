import { Component, ViewChild } from '@angular/core';
import { FormGroup, FormsModule, Validators, ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatFormField, MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { HttpClient } from '@angular/common/http';
import { MatIconModule } from '@angular/material/icon';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-recipe',
  imports: [MatInputModule, MatFormField, FormsModule,
    MatSelectModule, ReactiveFormsModule,
    MatPaginatorModule, MatTableModule, MatIconModule],
  templateUrl: './recipe.html',
  styleUrl: './recipe.css'
})
export class Recipe {
  recipeForm!: FormGroup;
  id: number =0;
  title: string='';
  description: string='';
  ingredients: string='';
  instructions: string='';
  edit: boolean=false;
  constructor(private http: HttpClient) {
    this.getAllRecipes();
  }


  ngOnInit():void{
    this.recipeForm = new FormGroup({
      id: new FormControl('', Validators.required),
      title: new FormControl('', Validators.required),
      description: new FormControl('', Validators.required),
      ingredients: new FormControl('', Validators.required),
      instructions: new FormControl('', Validators.required),
      image_url: new FormControl('', Validators.required)
    });
  }

  displayedColumns: string[] = ['id','title', 'description', 'ingredients', 'instructions','action'];
  dataSource = new MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  onAdd():void{

      let body = {
        title: this.title,
        description: this.description,
        ingredients: this.ingredients,
        instructions: this.instructions
      }
      this.http.post('http://localhost:8181/api/recipes', body).subscribe((resultData:any)=>{
        Swal.fire({
          icon:"success",
          title:"Recipe Added Successfully",
          showConfirmButton: false,
          timer: 1000
        });
        this.getAllRecipes();
        this.clear();
      });
  }


  getAllRecipes(){
    this.http.get('http://localhost:8181/api/recipes').subscribe((resultData:any)=>{
      this.dataSource=new MatTableDataSource(resultData);
      this.dataSource.paginator=this.paginator;
    });
  }


deleteItem(item: any) {
  Swal.fire({
    icon:"warning",
    title:"Are you sure you want to delete this recipe?",
    showCancelButton: true,
    confirmButtonText: "Delete",
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6"
  }).then((result)=>{
    if(result.isConfirmed){
      this.http.delete('http://localhost:8181/api/recipes'+'/'+item?.id).subscribe((result)=>{
        Swal.fire({
          icon:"success",
          title:"Recipe Deleted Successfully",
          showConfirmButton: false,
          timer: 1000
        });
        this.getAllRecipes();
      });
    }
  });
}
editItem(item: any) {
  this.edit = true;
  this.id = item.id;
  this.title = item.title;
  this.description = item.description;
  this.ingredients = item.ingredients;
  this.instructions = item.instructions;
}
clear() {
  this.recipeForm.reset;

  this.id =0;
  this.title='';
  this.description='';
  this.ingredients='';
  this.instructions='';
  this.edit = false;
}

onUpdate() {
  let body = {
        id: this.id,
        title: this.title,
        description: this.description,
        ingredients: this.ingredients,
        instructions: this.instructions
      }
      this.http.put('http://localhost:8181/api/recipes', body).subscribe((resultData:any)=>{
        Swal.fire({
          icon:"success",
          title:"Recipe Updated Successfully",
          showConfirmButton: false,
          timer: 1000
        });
        this.getAllRecipes();
        this.clear();
      });
}


}