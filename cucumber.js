export default{
        paths:['src/features/**/*.feature'],
        import:['src/stepdefinition/**/*.step.js',
            'src/support/hooks.js',
        ],
        format:['progress','allure-cucumberjs/reporter'],
        formateOption:{
            resultsDir :"allure-results"
        },

        publishQuiet:true

    }