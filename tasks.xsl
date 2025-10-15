<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0">

  <xsl:template match="/tasks">
    <html>
      <head>
        <title>Task List</title>
        <style>
          table { border-collapse: collapse; width: 50%; }
          th, td { border: 1px solid black; padding: 8px; text-align: left; }
          th { background-color: #f2f2f2; }
          .done { color: green; }
          .pending { color: red; }
        </style>
      </head>
      <body>
        <h2>Task List</h2>
        <table>
          <tr>
            <th>ID</th>
            <th>Task Name</th>
            <th>Status</th>
          </tr>
          <xsl:for-each select="task">
            <tr>
              <td><xsl:value-of select="@id"/></td>
              <td><xsl:value-of select="name"/></td>
              <td class="{status}"><xsl:value-of select="status"/></td>
            </tr>
          </xsl:for-each>
        </table>
      </body>
    </html>
  </xsl:template>

</xsl:stylesheet>
