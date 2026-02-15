// bunsik.js

const apiUrl = '/api/bunsik';  // REST API 기본 경로
let currentEditId = null;      // 수정 중인 주문 ID (없으면 새 주문)

// 페이지 로딩 시 주문 목록 불러오기
document.addEventListener('DOMContentLoaded', () => {
    loadOrders();
});

// ✅ 주문 목록 조회
function loadOrders() {
    fetch(apiUrl)
        .then(response => response.json())
        .then(data => {
            const tbody = document.getElementById('orderTableBody');
            tbody.innerHTML = ''; // 초기화

            data.forEach(order => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${order.id}</td>
                    <td>${order.name}</td>
                    <td>${order.stock}</td>
                    <td>${order.description}</td>
                    <td>
                        <button class="btn btn-sm btn-warning" onclick="editOrder(${order.id})">수정</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteOrder(${order.id})">삭제</button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        })
        .catch(error => console.error('주문 목록 로드 실패:', error));
}

// ✅ 주문 추가 모달 열기
function showAddOrderModal() {
    currentEditId = null;
    document.getElementById('modalTitle').innerText = '주문 추가';
    document.getElementById('orderForm').reset();
    const modal = new bootstrap.Modal(document.getElementById('orderModal'));
    modal.show();
}

// ✅ 주문 수정 모달 열기
function editOrder(id) {
    fetch(`${apiUrl}/${id}`)
        .then(response => response.json())
        .then(order => {
            currentEditId = id;
            document.getElementById('modalTitle').innerText = '주문 수정';

            // 기존 데이터 채우기
            document.getElementById('id').value = order.id;
            document.getElementById('name').value = order.name;
            document.getElementById('stock').value = order.stock;
            document.getElementById('description').value = order.description;
            // document.getElementById('price').value = order.price;

            // document.getElementById('orderId').value = order.id;
            // document.getElementById('productId').value = order.productId;
            // document.getElementById('quantity').value = order.quantity;
            // document.getElementById('totalPrice').value = order.totalPrice;
            // document.getElementById('customerName').value = order.customerName;
            // document.getElementById('customerEmail').value = order.customerEmail;
            // document.getElementById('status').value = order.status;

            const modal = new bootstrap.Modal(document.getElementById('orderModal'));
            modal.show();
        })
        .catch(error => console.error('주문 조회 실패:', error));
}

// ✅ 주문 저장 (추가 또는 수정)
function saveOrder() {
    const order = {
        id: parseInt(document.getElementById('id').value),
        name: (document.getElementById('name').value),
        stock: document.getElementById('stock').value,
        description: document.getElementById('description').value,
        price: parseInt(document.getElementById('price').value),
    };

    const method = currentEditId ? 'PUT' : 'POST';
    const url = currentEditId ? `${apiUrl}/${currentEditId}` : apiUrl;

    fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
    })
        .then(response => {
            if (!response.ok) throw new Error('저장 실패');
            return response.json();
        })
        .then(() => {
            loadOrders(); // 목록 새로고침
            bootstrap.Modal.getInstance(document.getElementById('orderModal')).hide();
        })
        .catch(error => console.error('주문 저장 실패:', error));
}

// ✅ 주문 삭제
function deleteOrder(id) {
    if (!confirm('정말 삭제하시겠습니까?')) return;

    fetch(`${apiUrl}/${id}`, { method: 'DELETE' })
        .then(response => {
            if (response.status === 204) {
                loadOrders();
            } else {
                alert('삭제 실패');
            }
        })
        .catch(error => console.error('주문 삭제 실패:', error));
}
