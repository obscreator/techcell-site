function whats() {
  const numero = "5599999999999"; // coloque seu número aqui
  const mensagem = "Olá, vim pelo site e quero informações.";
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
  window.open(url, "_blank");
}
