document.addEventListener('DOMContentLoaded', function() {
    const itens = [
        {
            id: 1,
            nome: "Lâmina do Crepúsculo",
            imagem: "img/lamina.webp",
            raridade: "Rara",
            nivel: 0
        },
        {
            id: 2,
            nome: "Amuleto da Voz Ancestral",
            imagem: "img/amuleto.webp",
            raridade: "Incomum",
            nivel: 0
        },
        {
            id: 3,
            nome: "Grimório das Chamas Silenciosas",
            imagem: "img/grimorio.webp",
            raridade: "Muito rara",
            nivel: 0
        },
        {
            id: 4,
            nome: "Anel do Tempo Fragmentado",
            imagem: "img/anel.webp",
            raridade: "Lendário",
            nivel: 0
        }
    ];

    const itemSelect = document.getElementById('itemSelect');
    const btnMelhorar = document.getElementById('btnMelhorar');
    const msg = document.getElementById('msg');
    const itemImg = document.getElementById('itemImg');
    const itemNome = document.getElementById('itemNome');
    const itemRaridade = document.getElementById('itemRaridade');
    const upgradeLista = document.getElementById('upgradeLista');

    function popularSelect() {
        itemSelect.innerHTML = '<option value="">Selecione um item</option>';
        itens.forEach(item => {
            const option = document.createElement('option');
            option.value = item.id;
            option.textContent = `${item.nome} (Nível ${item.nivel})`;
            itemSelect.appendChild(option);
        });
    }

    function atualizarExibicaoItem(itemId) {
        const item = itens.find(i => i.id === parseInt(itemId));
        
        if (item) {
            itemImg.src = item.imagem;
            itemNome.textContent = item.nome;
            itemRaridade.textContent = `${item.raridade} - Nível ${item.nivel}`;
            
            upgradeLista.innerHTML = `
                <li>Nível ${item.nivel + 1}: Dano aumenta +5</li>
                <li>Nível ${item.nivel + 2}: Nova habilidade desbloqueada</li>
                <li>Nível ${item.nivel + 3}: Efeito especial ativado</li>
            `;
            
            btnMelhorar.disabled = false;
        } else {
            itemImg.src = '';
            itemNome.textContent = '—';
            itemRaridade.textContent = 'Raridade: —';
            upgradeLista.innerHTML = '';
            btnMelhorar.disabled = true;
        }
    }

    function melhorarItem() {
        const itemId = itemSelect.value;
        if (!itemId) return;

        const item = itens.find(i => i.id === parseInt(itemId));
        
        item.nivel++;
        popularSelect();
        atualizarExibicaoItem(itemId);
        msg.textContent = `${item.nome} melhorado para nível ${item.nivel}!`;
        
        setTimeout(() => {
            msg.textContent = '';
        }, 3000);
    }

    itemSelect.addEventListener('change', function() {
        atualizarExibicaoItem(this.value);
    });

    btnMelhorar.addEventListener('click', melhorarItem);

    popularSelect();
});