
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmailService {
  private apiUrl = 'http://localhost/libs/send-email.php'; // Remplacez par l'URL de votre fichier PHP
  private api = 'http://localhost/libs/send-email2.php'; // Remplacez par l'URL de votre fichier PHP
  

  constructor() {}

  sendCommentNotification(projectname: string,aut:string,datedd:Date,dateff:Date,idp:number,mem:string,auteur:string, commentPageUrl: string): Promise<any> {
    
     let v:string[]=this.removeValueFromString(mem,auteur).split(',')
    console.log("ya welddiiiiiiii:",v)
    let dated=datedd;
    let datef=dateff;
    
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', this.apiUrl, true);
      xhr.setRequestHeader('Content-Type', 'application/json');

      xhr.onreadystatechange = () => {
        if (xhr.readyState === XMLHttpRequest.DONE) {
          if (xhr.status === 200) {
            resolve(JSON.parse(xhr.responseText));
          } else {
            reject(xhr.statusText);
          }
        }
      };

      const payload = JSON.stringify({aut,dated,datef, projectname,v,idp,commentPageUrl });
      xhr.send(payload);
    });
  }

  removeValueFromString(str: string, value: string): string {
    return str
      .split(',') // Convertit la chaîne en tableau
      .filter(item => item.trim() !== value) // Supprime l'élément correspondant
      .join(','); // Reconvertit en chaîne
  }




  sendnotifica(projectname: string, commentPageUrl: string): Promise<any> {
   
    
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.open('POST', this.api, true);
      xhr.setRequestHeader('Content-Type', 'application/json');

      xhr.onreadystatechange = () => {
        if (xhr.readyState === XMLHttpRequest.DONE) {
          if (xhr.status === 200) {
            resolve(JSON.parse(xhr.responseText));
          } else {
            reject(xhr.statusText);
          }
        }
      };

      const payload = JSON.stringify({projectname,commentPageUrl });
      xhr.send(payload);
    });
  }










}