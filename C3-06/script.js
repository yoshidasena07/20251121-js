const btnChange = document.quertSelector('.btn-change');

btnChange.addEventListener('click', () => {

    btnChange.classList.add('done');

    btnChange.textContent = '完了！';
});