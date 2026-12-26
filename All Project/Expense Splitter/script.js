const addMemberForm = document.getElementById("add-member-form");
const EXPENSE_MEMBER_KEY = "members";

function getItem(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function setItem(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

addMemberForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let value = document.querySelector("#member-name-input").value;
  let member = { id: `mem_${Date.now()}`, name: value };
  let members = getItem(EXPENSE_MEMBER_KEY);
  setItem(EXPENSE_MEMBER_KEY, [...members, member]);
  document.querySelector("#member-name-input").value = "";
  renderMember();
});

function renderMember() {
  let membersList = document.getElementById("members-list");
  membersList.innerHTML = "";
  let members = getItem(EXPENSE_MEMBER_KEY);
  members.forEach(({ id, name }) => {
    let li = document.createElement("li");
    li.className =
      "flex items-center justify-between py-2.5 px-1 hover:bg-slate-100/50 transition-colors gap-2";
    li.innerHTML = `<div class="flex items-center gap-3 min-w-0 flex-1">
                  <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-mono font-medium text-white shrink-0 select-none" style="background-color: #2F6B4F;">
                    ${name[0].toUpperCase()}
                  </span>
                  <span class="font-sans text-sm font-medium text-ledger-ink truncate break-words">${name}</span>
                </div>
                <button type="button" class="remove-member-btn text-ledger-muted hover:text-ledger-rust p-2 rounded-sm transition-colors cursor-pointer shrink-0 ml-2 min-w-[36px] min-h-[36px] flex items-center justify-center" data-id="${id}" title="Remove ram" aria-label="Remove ram">
                  <svg class="w-4 h-4 pointer-events-none" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                `;
    membersList.append(li);
  });
  membersList.addEventListener("click", (e) => {
    document.querySelector("li").remove();
    
    let member = getItem(EXPENSE_MEMBER_KEY);
    console.log(member);
  });
}

renderMember();
