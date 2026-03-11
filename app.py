from flask import Flask, render_template, redirect, url_for, request, flash
import mysql.connector

app = Flask(__name__)
app.secret_key = 'supersecretkey'  # needed for flash messages

# ✅ MySQL Connection Function
def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",                # default MySQL username (change if needed)
        password="kimi",   # ⚠️ replace with your actual MySQL password
        database="gsu_system"
    )

# ------------------- ROUTES -------------------

@app.route('/')
def home():
    return render_template('login.html')

@app.route('/login', methods=['POST'])
def login():
    email = request.form.get('email')
    password = request.form.get('password')

    connection = get_connection()
    cursor = connection.cursor(dictionary=True)

    # check if user exists in database
    cursor.execute("SELECT * FROM users WHERE email = %s AND password = %s", (email, password))
    user = cursor.fetchone()

    cursor.close()
    connection.close()

    if user:
        # successful login
        return redirect(url_for('index'))
    else:
        flash('Invalid email or password. Please try again.')
        return redirect(url_for('home'))

@app.route('/index')
def index():
    return render_template('index.html')


@app.route('/overdue')
def overdue():
    return render_template('overdue.html')

@app.route('/profile')
def profile():
    return render_template('profile.html')

@app.route('/tracker')
def tracker():
    return render_template('tracker.html')



# DASHBOARD NAV BAR SUBPAGES -----------------------------------------------------------

@app.route('/dashboard')
def dashboard():
    return render_template('index.html')


@app.route('/maintenance')
def maintenance():
    return render_template('maintenance.html')

@app.route('/archive')
def archive():
    return render_template('archive.html')

@app.route('/mail')
def mail():
    return render_template('mail.html')

# MAINTENANCE SUBPAGES -----------------------------------------------------------

@app.route('/Maintenance_ve')
def maintenance_ve():
    return render_template('Maintenance_ve.html')

@app.route('/Maintenance_mc')
def Maintenance_mc():
    return render_template('Maintenance_MC.html')

@app.route('/Maintenance_el')
def Maintenance_el():
    return render_template('Maintenance_EL.html')

@app.route('/Maintenance_pl')
def Maintenance_pl():
    return render_template('Maintenance_PL.html')

@app.route('/Maintenance_ac')
def Maintenance_ac():
    return render_template('MAINTENANCE_AC.html')


# MAIL SUBPAGES -----------------------------------------------------------

@app.route('/mail_inbox')
def mail_inbox():
    return render_template('mail_inbox.html')

@app.route('/mail_sent')
def mail_sent():
    return render_template('mail_sent.html')

@app.route('/mail_trash')
def mail_trash():
    return render_template('mail_trash.html')
if __name__ == '__main__':
    app.run(debug=True)
