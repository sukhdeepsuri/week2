import './Index.css';
import Card from './Card.jsx';

function Index() {
  return (
    <>
      <section class="section-index">
        <div class="container">
          <h1 class="section-heading">
            Popular homes in Pune<i class="fa-solid fa-arrow-right"></i>
          </h1>

          <div class="cards-grid">
            <Card title="Flat in Pune City" price={(3847).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1709187516056-d4929b67e89f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074" />
            <Card title="Flat in Pune City" price={(5478).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1703565426315-4209c2e88eea?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074" />
            <Card title="Flat in Pune City" price={(5928).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1728060361464-aa73da809dc6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1688" />
            <Card title="Flat in Pune City" price={(4679).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1665480893972-be6ea93d8779?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074" />
            <Card title="Flat in Pune City" price={(5362).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1667375186016-db03fabfc259?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" />
            <Card title="Flat in Pune City" price={(5067).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1695124566076-9e510f268acf?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1309" />
            <Card title="Flat in Pune City" price={(4873).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1595154995335-c5fb23a586e5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074" />
          </div>

          <h1 class="section-heading">
            Available in North Goa this weekend<i class="fa-solid fa-arrow-right"></i>
          </h1>
          <div class="cards-grid">
            <Card title="Flat in Calangute" price={(4412).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1689729738817-fb1f4256769d?q=80&w=1333&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Flat in Candolim" price={(7105).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1602002418082-a4443e081dd1?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Flat in Candolim" price={(3338).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1614506660579-c6c478e2f349?q=80&w=1228&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Flat in Candolim" price={(5795).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1662385930165-49ebaa03b152?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Flat in Candolim" price={(6357).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1698140505387-24f68ba922f7?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Flat in Candolim" price={(13466).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1698140505484-c3cd281511e6?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Guest house in Calangute" price={(7998).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1761470427837-742a93e1a3bb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
          </div>

          <h1 class="section-heading">
            Stay in South Goa<i class="fa-solid fa-arrow-right"></i>
          </h1>
          <div class="cards-grid">
            <Card title="Flat in South Goa" price={(6733).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1761039265583-9489b4246454?q=80&w=1143&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Appartment in Chauri" price={(6049).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1723376779603-69f15cdfa034?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Guest suite in Canacona" price={(3901).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1760067538612-c0ecd3bc3d3a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Guest house in Majorda" price={(6848).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1761470371217-a4de0ff0e8df?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Flat in Arpora" price={(5035).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1760067538299-3f58e7a99fc5?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Guest house in Majorda" price={(3732).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1669664863985-ac4a81e7483e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
            <Card title="Guest house in Majorda" price={(10271).toLocaleString('en-IN')} link="https://images.unsplash.com/photo-1668260592478-a6513b0a690e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
          </div>
        </div>
      </section>
    </>
  );
}

export default Index;
