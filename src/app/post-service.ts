import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';


export interface PostType{
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private apiUrl = 'https://jsonplaceholder.typicode.com/posts';
  
  constructor(private http : HttpClient) { }

  getPosts():Observable<PostType[]>{
    return this.http.get<PostType[]>(this.apiUrl)
  }
  getPostById(id: number):Observable<PostType>{
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<PostType>(url);
  }

  addPost(post: Partial<PostType>): Observable<PostType>{
    return this.http.post<PostType>(this.apiUrl, post);
  }

  updatePost(id: number, post: Partial<PostType>): Observable<PostType>{
    const url = `${this.apiUrl}/${id}`;
    return this.http.put<PostType>(url, post);
  } 

  deletePost(id: number): Observable<void>{
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url);
  }
}
