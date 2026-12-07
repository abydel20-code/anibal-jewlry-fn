<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/catalogo">
    <section aria-labelledby="t-piezas">
      <h2 id="t-piezas">Nuestras piezas (<xsl:value-of select="count(joya)"/>)</h2>
      <div class="grid grid--productos">
        <xsl:for-each select="joya">
          <article class="card producto" data-categoria="{categoria}">
            <img src="{imagen}" alt="{nombre}" width="400" height="400" loading="lazy"/>
            <div class="card__cuerpo">
              <p class="producto__cat"><xsl:value-of select="categoria"/></p>
              <h3><xsl:value-of select="nombre"/></h3>
              <p><xsl:value-of select="descripcion"/></p>
              <p class="producto__mat"><xsl:value-of select="material"/></p>
              <p class="producto__pie">
                <strong class="precio"><xsl:text>RD$</xsl:text><xsl:value-of select="format-number(precio,'#,##0')"/></strong>
                <xsl:choose>
                  <xsl:when test="stock = 0"><span class="etiqueta etiqueta--agotado">Agotado</span></xsl:when>
                  <xsl:when test="stock &lt;= 3"><span class="etiqueta etiqueta--poco">Últimas <xsl:value-of select="stock"/></span></xsl:when>
                  <xsl:otherwise><span class="etiqueta">Disponible</span></xsl:otherwise>
                </xsl:choose>
              </p>
            </div>
          </article>
        </xsl:for-each>
      </div>
    </section>

    <section aria-labelledby="t-tabla" class="tabla-seccion">
      <h2 id="t-tabla">Tabla comparativa</h2>
      <div class="tabla-wrap" role="region" aria-labelledby="t-tabla" tabindex="0">
        <table>
          <caption>Piezas de Aníbal de Jewelry con su categoría, material, precio y existencias</caption>
          <thead>
            <tr>
              <th scope="col">Código</th>
              <th scope="col">Pieza</th>
              <th scope="col">Categoría</th>
              <th scope="col">Material</th>
              <th scope="col">Precio (RD$)</th>
              <th scope="col">Stock</th>
            </tr>
          </thead>
          <tbody>
            <xsl:for-each select="joya">
              <tr data-categoria="{categoria}">
                <th scope="row"><xsl:value-of select="@id"/></th>
                <td><xsl:value-of select="nombre"/></td>
                <td><xsl:value-of select="categoria"/></td>
                <td><xsl:value-of select="material"/></td>
                <td class="num">RD$<xsl:value-of select="format-number(precio,'#,##0')"/></td>
                <td class="num"><xsl:value-of select="stock"/></td>
              </tr>
            </xsl:for-each>
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" colspan="4">Suma de precios del catálogo</th>
              <td class="num" colspan="2">RD$<xsl:value-of select="format-number(sum(joya/precio),'#,##0')"/></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  </xsl:template>
</xsl:stylesheet>
