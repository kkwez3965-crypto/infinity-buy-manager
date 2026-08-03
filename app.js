const accountList = document.getElementById("accountList");
const newAccount = document.getElementById("newAccount");

let accounts = [];

function renderAccounts() {

    if(accounts.length === 0){

        accountList.innerHTML = `
            <div class="empty">
                <h2>📁 계좌가 없습니다</h2>
                <br>
                <p>위의 "새 계좌 만들기" 버튼을 눌러 첫 계좌를 만들어보세요.</p>
            </div>
        `;

        return;
    }

    accountList.innerHTML = "";

    accounts.forEach((item,index)=>{

        accountList.innerHTML += `
            <div class="card">

                <h2>${item.symbol}</h2>

                <div class="row">
                    <span class="label">분할</span>
                    <span class="value">${item.split}분할</span>
                </div>

                <div class="row">
                    <span class="label">T VALUE</span>
                    <span class="value">${item.t}</span>
                </div>

                <div class="row">
                    <span class="label">평균단가</span>
                    <span class="value">$${item.avg}</span>
                </div>

                <div class="row">
                    <span class="label">수익률</span>
                    <span class="plus">${item.profit}%</span>
                </div>

            </div>
        `;
    });

}

newAccount.addEventListener("click",()=>{

    const symbol = prompt("종목을 입력하세요 (예:TQQQ)");

    if(!symbol) return;

    accounts.push({

        symbol:symbol.toUpperCase(),

        split:40,

        t:0,

        avg:0,

        profit:0

    });

    renderAccounts();

});

renderAccounts();
