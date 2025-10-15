from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from webdriver_manager.chrome import ChromeDriverManager
import time

driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()))

driver.get("http://localhost:3000/")
driver.maximize_window()

print("Page Title:", driver.title)

if "FORM" in driver.page_source:
    print("Page content loaded correctly.")
else:
    print("Page content missing expected text.")

try:
    button = driver.find_element(By.ID, "submitBtn")
    button.click()
    print("Button clicked successfully.")
except Exception as e:
    print("Button not found or click failed:", e)

time.sleep(3)
driver.quit()
