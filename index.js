import { cart } from './cart-data.js';

function genItem(item){  //ho creato una funzione template per poter aggiungere con facilità 
                        // futuri elementi item
const itemTemplate=`
 <li class="list-group-item item">
                        <div class="d-flex flex-row d-flex justify-content-between align-items-center">
                            <div class="item-name">
                                ${item.name}
                            </div>  

                            <div class="d-flex flex-row align-items-center justify-content-end flex-wrap">
                                <span class="ms-2 d-flex flex-row align-items-center">
                                    <label class="me-1" for="quantity">qty:</label>
                                    <input class="form-control item-quantity" value="1" type="number" style="width: 70px">
                                </span>
                                <span class="ms-2">
                                    <span class="item-price">1500€</span>
                                    <span class="item-discount">(-300€)</span>
                                </span>
                            </div>
                        </div>
                    </li>
`;  //attenzione; utilizza: ``
    const toAdd=document.createElement('div');
    toAdd.innerHTML=itemTemplate.trim();  //.trim() elimina spazi vuoti a inizio o fine e permette di evitare errori di lettura html
    return toAdd.firstChild;
}  

window.onload=function(){  //window: variabile globale esterna che permette il monitoraggio della pagina (esempio quando sono state scaricate dei file dalla pagina, l'utente che cambia dimensione alla pagina ecc)
    //console.log('ho caricato');  //svolge un azione quando la pagina si è caricata
    const listContainer = this.document.getElementById('items-list');
    cart.forEach(item=>{
        /*const toAdd= document.createElement('li');  //aggiungo un nome per far funzionare appendChild (come: li, ul, p, div, span, etc...)
        toAdd.classList.add('list-group-item');
        toAdd.textContentContent = item.name; //nome elemento che vado ad aggiungere ad 'li'
        listContainer.appendChild(toAdd);  //lo aggiungo alla lista
        */
        const toAdd = genItem(item);
        listContainer.appendChild(toAdd);
    }
    )
}