import { cart } from './cart-data.js';
import { calcCartItem, getTransportFee } from './cart-utils.js';

const VAT = 0.22;

function printPrice(num){
    return `${num.toFixed(2)}€`;
}

function genItem(item, onQtyChange){  
    // ho creato una funzione template per poter aggiungere con facilità 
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
                    <input class="form-control item-quantity" 
                           value="${item.quantity}" 
                           type="number" 
                           style="width: 70px">
                </span>
                <span class="ms-2">
                    <span class="item-price">${printPrice(item.totalPrice)}</span>
                    <span class="item-discount">(-${printPrice(item.discountAmount)})</span>
                </span>
            </div>
        </div>
    </li>  
    `;  // attenzione; utilizza: `` 

    /// QUESTA SEZIONE CREA UN ELEMENTO  (in questo caso div) ///
    const toAdd=document.createElement('div');
    toAdd.innerHTML=itemTemplate.trim();  
    // .trim() elimina spazi vuoti a inizio o fine e permette di evitare errori di lettura html
    
    const element = toAdd.firstChild;

    const input = element.querySelector('input.item-quantity');

    /// SE VIENE MODIFICATA LA QUANTITA ///
    input.addEventListener('change', (event) => {
        const newValue = event.target.value;

        if(onQtyChange){
            onQtyChange(newValue);
        }
    });

    return element;
}

function updateItem(element, item){
    /// AGGIORNA PREZZO E SCONTO VISIVAMENTE ///
    const priceTag = element.querySelector('.item-price');
    const discountTag = element.querySelector('.item-discount');

    priceTag.textContent = printPrice(item.totalPrice);
    discountTag.textContent = `(-${printPrice(item.discountAmount)})`;
}

function updateSummary(items, vat, container){

    ///  QUESTA SEZIONE CREA IL SOMMARIO ORDINE  ///    

    const calcList = items.map(item => calcCartItem(item, vat));
    
    const netPrice = calcList.reduce((total, item)=>{
        return total + item.totalNetPrice;
    },0);

    const vatValue = calcList.reduce((total, item)=>{
        return total + (item.totalPrice - item.totalNetPrice);
    },0);

    const total = calcList.reduce((total, item)=>{
        return total + item.totalPrice;
    },0);

    const totalWeight = calcList.reduce((total, item)=>{
        return total + item.totalWeight;
    },0);

    const transportFee = getTransportFee(totalWeight);

    const template = `
        <div>
            <div class="d-flex justify-content-between">
                <span>Net Total:</span>
                <span>${printPrice(netPrice)}</span>
            </div>

            <div class="d-flex justify-content-between">
                <span>VAT:</span>
                <span>${printPrice(vatValue)}</span>
            </div>

            <div class="d-flex justify-content-between">
                <span>Transport:</span>
                <span>${printPrice(transportFee)}</span>
            </div>

            <hr>

            <div class="d-flex justify-content-between">
                <span>Total:</span>
                <span>${printPrice(total + transportFee)}</span>
            </div>
        </div>
    `;

    const toAdd = document.createElement('div');
    toAdd.innerHTML = template.trim();

    container.innerHTML = '';
    container.appendChild(toAdd.firstChild);
}

window.onload=function(){  
    // window: variabile globale esterna che permette il monitoraggio della pagina
    // (esempio quando sono state scaricate dei file dalla pagina,
    // l'utente che cambia dimensione alla pagina ecc)

    const listContainer = document.getElementById('items-list');
    const summaryContainer = document.querySelector('.order-summary');

    listContainer.innerHTML = '';

    cart.forEach(item=>{

        const calculated = calcCartItem(item, VAT);

        const toAdd = genItem(calculated, (newQuantity) => {

            item.quantity = Number(newQuantity);

            /// SEZIONE PER CALCOLARE UN NUOVO PREZZO TOTALE SE VIENE MODIFICATA LA QUANTITA ///
            const recalculated = calcCartItem(item, VAT);

            updateItem(toAdd, recalculated);

            updateSummary(cart, VAT, summaryContainer);
        });

        listContainer.appendChild(toAdd);
    });

    /// calcolo iniziale sommario ///
    updateSummary(cart, VAT, summaryContainer);
}