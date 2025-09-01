//função para rolagem suave até a seção projeto.
function projeto() {
    const section = document.getElementById('projetos');
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth' // Rolagem suave
        });
    }
}
//função para rolagem suave até a seção contatos.
function contato() {
    const section = document.getElementById('contato');
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth' // Rolagem suave
        });
    }
}

//função de enviar formulário
function enviaForm(){
    const form = document.getElementById('form');
    if (form){
        form.reset();
        alert('Enviado com sucesso!')
    }else{
        console.error('Formulário não encontrato')
    }

};