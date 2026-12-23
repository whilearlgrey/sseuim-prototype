// 페이지 전환 및 초기 화면 실행

function go(p) {
    traceSelected=-1;
    detailView='main';
    page=p;
    app.classList.toggle("home-page", p==="home");
    document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active', b.dataset.nav===p || (p==='detail'&&b.dataset.nav==='materials')||(p==='artwork'&&b.dataset.nav==='gallery')||((p==='idea'||p==='project')&&b.dataset.nav==='projects')));
    render();
    animateSections();
    window.scrollTo(0, 0)
}
function render() {
    switch (page) {
        case 'home': renderHome();
        break;
        case 'materials': renderMaterials();
        break;
        case 'detail': renderMaterialDetail();
        break;
        case 'projects': renderProjects();
        break;
        case 'project': renderProjectDetail();
        break;
        case 'idea': renderIdeaDetail();
        break;
        case 'gallery': renderGallery();
        break;
        case 'artwork': renderArtworkDetail();
        break;
        case 'mine': renderMyPage();
        break;
        case 'stats': renderStatistics();
        break;
    }
}
go('home');
