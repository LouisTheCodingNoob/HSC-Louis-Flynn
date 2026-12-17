does this include the following checklist requirements? var degreesCelsius = 27;
var greeting = 'Hello world';
var displayGreeting = true;
var skyConditions = ['Sunny', 'Rainy', 'Cloudy'];
var hourNow = 19;

if (hourNow > 18) {
	var degreesFarenheit = degreesCelsius * (9/5) + 32;
	document.write('<br>It is currently ' + degreesFarenheit + ' degrees Farenheit.');
}

if (hourNow > 12 && displayGreeting) {
	greeting = 'Good afternoon,';
}

skyConditions = ['Sunny', 'Cloudy', 'Rainy'];

function updateHeader() {
	var header = document.getElementById('header');
	header.textContent = greeting;
}

function calculateFarenheit(degreesCelsius) {
	return degreesCelsius * (9/5) + 32;
}

var area = (function() {
	var width = 30;
	var height = 40;
	return width * height;
}());

var pageInfo = {
	title: 'Case Studies',
	description: 'This page details different case studies for Princiled Software Solutions.',
	pageNumber: 1,
	isPublished: true,
	caseStudies: ['MapAuthority', 'Do it Best'],
	caseStudyCount: function () {
		return this.caseStudies.length;
	}
};

var pageInfo = new Object();

pageInfo.title = 'Case Studies';
pageInfo.description = 'Principled Software Solutions Case Studies';
pageInfo.pageNumber = 1;
pageInfo.isPublished = true;
pageInfo.caseStudies = ['MapAuthority', 'Do it Best'];
pageInfo.caseStudyCount = function () {
	return this.caseStudies.length;
};

delete pageInfo.title;

pageInfo.caseStudies = ['MapAuthority', 'Do it Best','HSC'];
pageInfo['title'] = 'A new title';

var pageInfo = {
	title: 'Case Studies',
	description: 'This page details different case studies for Principled Software Solutions.',
	caseStudies: [
		{
			title: 'MapAuthority',
			description: 'I partnered with Redesigned Retail to embark on a two year project to build a website designed to allow suppliers to monitor and enforce Amazon pricing among their retailers. As the sole developer, I built the entire site from the ground up, including setting up the full end-to-end cloud architecture. The result was a robust, scalable solution that met the client\'s needs and exceeded their expectations.',
			quote: '"Matt delivered an exceptional product that exceeded our expectations. His ability to bridge the gap between stakeholders like myself and the complexities of technology is truly unparalleled." - Kyle H., Owner of Redesigned Retail and MapAuthority',
			durationMonths: 24,
			hasQuote: true,
			technologiesLearned: ['C#', 'NET Core', 'Vue 3']
		},
		{
			title: 'Do it Best - Rebate Team',
			description: 'The Rebate Team was one of the largest and most collaborative development teams at Do it Best, consisting of eight developers (myself included), a UI/UX engineer, a business analyst, and finance stakeholders. Over the course of six months, we worked closely with the finance team to design and develop a robust application for calculating and managing member store rebates. The application was successfully delivered on time and within budget, meeting all stakeholder expectations. Additionally, the Rebate Team was recognized for its exceptional collaboration and performance, earning the highest developer satisfaction rating among all teams at Do it Best. This experience not only showcased my ability to work effectively within a large, cross-functional team but also reinforced the importance of aligning technical solutions with business needs to drive impactful results.',
			durationMonths: 24,
			hasQuote: false,
			technologiesLearned: ['c#', '.NET Core', 'Aurelia']
		}
	],
	caseStudyCount: function () {
		return this.caseStudies.length;
	}
};

var pageBreak = '<br><br>';
var header = document.getElementById('header');
var paragraph = document.getElementById('paragraph');
var div = document.getElementById('div');
var count = pageInfo.caseStudyCount();

header.textContent = pageInfo.title;
paragraph.textContent = pageInfo.description;

div.innerHTML = pageInfo.caseStudies[0].title;
div.innerHTML += pageBreak + pageInfo.caseStudies[0].description;
div.innerHTML += pageBreak + pageInfo.caseStudies[0].durationMonths;

if (pageInfo.caseStudies[0].hasQuote) {
	div.innerHTML += pageBreak + pageInfo.caseStudies[0].quote;
}

div.innerHTML += pageBreak + 'Technologies Learned: ' + pageInfo.caseStudies[0].technologiesLearned[0] + ', ' + pageInfo.caseStudies[0].technologiesLearned[1] + ', ' + 
pageInfo.caseStudies[0].technologiesLearned[2];

div.innerHTML += pageBreak + pageInfo.caseStudies[1].title;
div.innerHTML += pageBreak + pageInfo.caseStudies[1].description;
div.innerHTML += pageBreak + pageInfo.caseStudies[1].durationMonths;

if (pageInfo.caseStudies[1].hasQuote) {
	div.innerHTML += pageBreak + pageInfo.caseStudies[1].quote;
}

div.innerHTML += pageBreak + 'Technologies Learned: ' + pageInfo.caseStudies[1].technologiesLearned[0] + ', ' + pageInfo.caseStudies[1].technologiesLearned[1] + ', ' + 
pageInfo.caseStudies[1].technologiesLearned[2];

header.textContent = pageInfo.title.toUpperCase();
div.innerHTML += pageBreak + pageInfo.title.toLowerCase();

var number = 10.2366;

div.innerHTML += pageBreak + number.toFixed(2);
div.innerHTML += pageBreak + number.toPrecision(3);

var pi = Math.PI;
div.innerHTML += pageBreak + Math.round(pi);
div.innerHTML += pageBreak + Math.floor(pi);

var today = new Date();

div.innerHTML += pageBreak + 'copyright ' + today.getFullYear();
div.innerHTML += pageBreak + today.getMonth();

for (var i = 0; i < count; i++) 
{
	div.innerHTML += pageBreak + pageInfo.caseStudies[i].title;
	div.innerHTML += pageBreak + pageInfo.caseStudies[i].description;

	if (pageInfo.caseStudies[i].hasQuote === true) {
		div.innerHTML += pageBreak + pageInfo.caseStudies[i].quote;
	}

	div.innerHTML += pageBreak + 'Technologies Learned: ';

	for (var x = 0; x < pageInfo.caseStudies[i].technologiesLearned.length; x++) {
		div.innerHTML += pageInfo.caseStudies[i].technologiesLearned[x] + ', ';
	}
}

var i = 0;
while (i < count) {

	div.innerHTML += pageBreak + pageInfo.caseStudies[i].title;
	div.innerHTML += pageBreak + pageInfo.caseStudies[i].description;

	if (pageInfo.caseStudies[i].hasQuote === true) {
		div.innerHTML += pageBreak + pageInfo.caseStudies[i].quote;
	}

	div.innerHTML += pageBreak + 'Technologies Learned: ';

	var x = 0;
	do {
		div.innerHTML += pageInfo.caseStudies[i].technologiesLearned[x] + ', ';

		x++;

	} while (x < pageInfo.caseStudies[i].technologiesLearned.length);

	i++;
}

if (count == '2') {
	div.innerHTML += pageBreak + 'Case Study Count is equal to 2';
}

if (count != '2') {
	div.innerHTML += pageBreak + 'Case Study Count is not equal to 2';
}

if (count === '2') {
	div.innerHTML += pageBreak + 'Case Study Count is strict equal to 2';
}

if (count !== '2') {
	div.innerHTML += pageBreak + 'Case Study Count is not strict equal to 2';
}

if (count > 2) {
	div.innerHTML += pageBreak + 'Case Study Count is greater than 2';
}

if (count < 2) {
	div.innerHTML += pageBreak + 'Case Study Count is less than 2';
}

if (count >= '2') {
	div.innerHTML += pageBreak + 'Case Study Count is greater than or equal to 2';
}

if (count <= '2') {
	div.innerHTML += pageBreak + 'Case Study Count is less than or equal to 2';
}

if (count !== '2' && count > 2) {
	div.innerHTML += pageBreak + 'Case Study is not strict equal to 2 and is greater than 2.';
} else {
	div.innerHTML += pageBreak + 'Case study is strict equal to 2 and is greater than 2.';
}

if (count !== '2' || count > 2) {
	div.innerHTML += pageBreak + 'Case Study is not strict equal to 2 or count is greater than 2.';
}

if (!(count === '2')) {
	div.innerHTML += pageBreak + 'Case Study is not strict equal to 2.';
}

var date = new Date();
var day = date.getDay();

switch (day) {
	case 0:
		div.innerHTML += pageBreak + 'Today is Sunday';
		break;
	case 1:
		div.innerHTML += pageBreak + 'Today is Monday';
		break;
	case 2:
		div.innerHTML += pageBreak + 'Today is Tuesday';
		break;
	case 3:
		div.innerHTML += pageBreak + 'Today is Wednesday';
		break;
	case 4:
		div.innerHTML += pageBreak + 'Today is Thursday';
		break;
	case 5:
		div.innerHTML += pageBreak + 'Today is Friday';
		break;
	case 6:
		div.innerHTML += pageBreak + 'Today is Saturday';
		break;
}

var section1 = document.getElementById('s1');

var paragraphs = document.getElementsByClassName('paragraph');

for (var i = 0; i < paragraphs.length; i++) {
	paragraphs[i].innerHTML = pageBreak + paragraphs[i].textContent;
}

var listItems = document.getElementsByTagName('li');

var ulListItem = document.querySelector('ul>li');
var prevItem = ulListItem.previousElementSibling;
var nextItem = ulListItem.nextElementSibling;

var list = document.getElementsByTagName('ul')[0];
var firstItem = list.firstElementChild;
var lastItem = list.lastElementChild;

var secondList = document.getElementsByTagName('ul')[1];
var newListItem = document.createElement('li');
var newText = document.createTextNode('Create Video Games');
newListItem.appendChild(newText);
secondList.appendChild(newListItem);
secondList.removeChild(newListItem);

var subHeader = document.querySelector('h2');
if (subHeader.hasAttribute('class')) {
	subHeader.className = 'header-color-red';
}

var firstNameInput = document.getElementById('first');
var lastNameInput = document.getElementById('last');
var emailInput = document.getElementById('email');
var messageInput = document.getElementById('message');
var sendButton = document.getElementById('send');
var errorElement = document.getElementById('error');

function validateFirstName() {
	if (firstNameInput.value == '') {
		errorElement.innerHTML += '<br>First name must have at least one character';
	}
}

function validateEmail(e) {
	if (!emailInput.value.includes('@')) {
		errorElement.innerHTML += '<br>Email field must contain a valid email';
		e.preventDefault();	
	}
}

firstNameInput.onblur = validateFirstName;
sendButton.onclick = validateEmail;

function validateLastName() {	
	if (lastNameInput.value == '') {
		errorElement.innerHTML += '<br>Last name must have at least one character';
	}
}

lastNameInput.addEventListener('blur', validateLastName, false);

function validateMessage(minLength) {
	if (messageInput.value.length < minLength) {
		errorElement.innerHTML += '<br>Message must have more than ' + minLength + ' characters';
	}
}

messageInput.addEventListener('blur', function() {
	var minLength = 5;
	validateMessage(minLength);
}, false);